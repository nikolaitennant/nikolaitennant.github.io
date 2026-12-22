"""Reproduce the website's historical refit from the original Brown repository.

Check out https://github.com/nikolaitennant/Premier-League-Result-Projections
at beee21fe58a448070755475fccb4478b2e9fcddb. Run this script with its root
as the first argument and the output CSV path as the second. Tested with
Python 3.10, numpy 1.22.4, scipy 1.9.3, pandas 1.4.2, scikit-learn 1.1.1
and lightgbm 4.6.0. Only the archived CSVs are read.
"""
import csv
import sys
from collections import defaultdict, deque
from datetime import datetime
from pathlib import Path

import numpy as np
import pandas as pd
from lightgbm import LGBMClassifier
from sklearn.compose import ColumnTransformer
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import TimeSeriesSplit
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler, OneHotEncoder, StandardScaler


def match_key(row):
    odds = tuple(float(row[k]) for k in ("B365H", "B365D", "B365A"))
    outcome = "ADH".index(row["FTR"]) if "FTR" in row else int(float(row["Result"]))
    return row["Referee"], odds, outcome


def fixtures(source, table):
    # The model table omits the club names. Restore them for display only.
    # Two rows share a key on different dates. Match those in date order.
    lookup = defaultdict(deque)
    for year in (21, 22):
        with (source / "data" / f"matches_{year}.csv").open() as f:
            for row in csv.DictReader(f):
                row["day"] = datetime.strptime(row["Date"], "%m/%d/%y").date().isoformat()
                lookup[match_key(row)].append(row)
    games = [lookup[match_key(row)].popleft() for _, row in table.iterrows()]
    assert not any(lookup.values())
    assert [g["day"] for g in games] == sorted(g["day"] for g in games)
    return games


def forecast(X, y, train, test):
    team = [c for c in X if c.startswith(("HICT ", "AICT "))]
    other = [c for c in X if c.startswith(("B365", "DifICT "))]
    assert len(team) == 16 and len(other) == 32
    preprocess = ColumnTransformer([
        ("onehot", OneHotEncoder(sparse=False, handle_unknown="ignore"), ["Referee"]),
        ("minmax", MinMaxScaler(), team), ("std", StandardScaler(), other),
    ])
    # Reuse the settings in the notebook without tuning them again.
    model = make_pipeline(preprocess, LGBMClassifier(
        colsample_bytree=.99, max_depth=40, min_child_samples=20,
        min_child_weight=1e-5, n_estimators=5, num_leaves=3,
        random_state=60, n_jobs=1, verbosity=-1,
    ))
    model.fit(X.iloc[train], y.iloc[train])
    assert list(model.classes_) == [0, 1, 2]  # away, draw, home
    return model.predict_proba(X.iloc[test])[:, ::-1]


def refit(source, output):
    tables = source / "results" / "Tables"
    X = pd.read_csv(tables / "X7_lagged.csv", index_col=0)
    y = pd.read_csv(tables / "y7_lagged.csv", index_col=0).Result.astype(int)
    table = pd.read_csv(tables / "final_dataset.csv", index_col=0)
    assert len(X) == len(y) == 450 and len(table) == 457 and "Result" not in X
    assert np.array_equal(y, table.Result.to_numpy()[7:])
    games = fixtures(source, table)[7:]
    for key in ("B365H", "B365D", "B365A", "HICT", "AICT", "DifICT"):
        assert np.allclose(X[key + " most recent match"], table[key].to_numpy()[7:])
        for n in range(1, 8):
            col = key + f" lag {n} match" + ("es" if n > 1 else "")
            assert np.allclose(X[col], table[key].to_numpy()[7-n:-n])
    base = X.copy()
    base.loc[:, X.columns.str.startswith(("HICT", "AICT", "DifICT"))] = 0.
    headings = ("Bet365 decimal odds", "Refitted model probability",
                "Market probability (normalised)", "Refit with team ratings held constant")
    rows = [["Test fold", "Date", "Home", "Away", "Home goals", "Away goals", "Result"]
            + [f"{name} {side}" for name in headings for side in ("home", "draw", "away")]]
    for fold, (train, test) in enumerate(TimeSeriesSplit(n_splits=2).split(X), 1):
        full = forecast(X, y, train, test)
        fixed = forecast(base, y, train, test)
        if fold == 1:
            assert confusion_matrix(y.iloc[test], 2-full.argmax(axis=1)).tolist() == [
                [34, 0, 25], [10, 2, 18], [6, 0, 55]]
        for i, j in enumerate(test):
            game = games[j]
            prices = np.array([float(game["B365"+key]) for key in "HDA"])
            implied = (1/prices) / (1/prices).sum()
            rows.append([fold, game["day"], game["HomeTeam"], game["AwayTeam"],
                         game["FTHG"], game["FTAG"], ("Away", "Draw", "Home")[y.iloc[j]]]
                        + [round(float(v), 9) for group in (prices, full[i], implied, fixed[i]) for v in group])
    with output.open("w", newline="", encoding="utf-8-sig") as f:
        csv.writer(f, lineterminator="\n").writerows(rows)


if __name__ == "__main__":
    refit(Path(sys.argv[1]), Path(sys.argv[2]))
