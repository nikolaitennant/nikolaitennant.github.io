// The browser renders the current screen and sends the reader's actions back to Swift.
private struct Screen {
    var kind: Int32 = 0         // class, question, library, source page
    var item: Int32 = 0         // question or document index
    var page: Int32 = 1
    var question: Int32 = -1    // origin of the highlighted citation
    var citation: Int32 = -1
}

private struct Navigation {
    var screens = InlineArray<32, Screen>(repeating: Screen())
    var top = 0

    mutating func push(_ next: Screen) {
        if top == screens.count - 1 {
            // Keep the class home at index zero even after a long browsing session.
            for i in 1..<top { screens[i] = screens[i + 1] }
        } else {
            top += 1
        }
        screens[top] = next
    }
}

nonisolated(unsafe) private var reader = Navigation()

@_cdecl("open_question")
public func openQuestion(_ index: Int32) { reader.push(Screen(kind: 1, item: index)) }

@_cdecl("open_library")
public func openLibrary() { reader.push(Screen(kind: 2)) }

@_cdecl("open_page")
public func openPage(_ doc: Int32, _ page: Int32, _ question: Int32, _ citation: Int32) {
    reader.push(Screen(kind: 3, item: doc, page: page, question: question, citation: citation))
}

@_cdecl("turn_page")
public func turnPage(_ step: Int32, _ count: Int32) {
    var current = reader.screens[reader.top]
    guard current.kind == 3, step == 1 || step == -1 else { return }
    let page = current.page + step
    guard page >= 1 && page <= count else { return }
    current.page = page
    current.citation = -1
    reader.screens[reader.top] = current
}

@_cdecl("reader_back")
public func back() { if reader.top > 0 { reader.top -= 1 } }

@_cdecl("screen_kind")
public func kind() -> Int32 { reader.screens[reader.top].kind }
@_cdecl("screen_item")
public func item() -> Int32 { reader.screens[reader.top].item }
@_cdecl("screen_page")
public func page() -> Int32 { reader.screens[reader.top].page }
@_cdecl("screen_question")
public func question() -> Int32 { reader.screens[reader.top].question }
@_cdecl("screen_citation")
public func citation() -> Int32 { reader.screens[reader.top].citation }
