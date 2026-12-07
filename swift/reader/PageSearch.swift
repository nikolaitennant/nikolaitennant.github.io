// Browser demo search across the sample class. The hosted app uses hybrid retrieval.
private func wordByte(_ b: UInt8) -> Bool {
    (b >= 48 && b <= 57) || (b >= 97 && b <= 122)
}

private func nextWord(_ bytes: UnsafeBufferPointer<UInt8>, _ start: inout Int) -> Range<Int>? {
    while start < bytes.count && !wordByte(bytes[start]) { start += 1 }
    let first = start
    while start < bytes.count && wordByte(bytes[start]) { start += 1 }
    return first == start ? nil : first..<start
}

// Both buffers hold lowercase ASCII. Score each distinct query term once per page.
@_cdecl("rank_page")
public func rankPage(_ queryBytes: UnsafePointer<UInt8>, _ queryLength: Int32,
                     _ pageBytes: UnsafePointer<UInt8>, _ pageLength: Int32) -> Int32 {
    let query = UnsafeBufferPointer(start: queryBytes, count: Int(queryLength))
    let page = UnsafeBufferPointer(start: pageBytes, count: Int(pageLength))
    var score: Int32 = 0
    var q = 0
    while let wanted = nextWord(query, &q) {
        var preceding = 0
        var repeated = false
        while let term = nextWord(query, &preceding), term.lowerBound < wanted.lowerBound {
            if query[term].elementsEqual(query[wanted]) { repeated = true; break }
        }
        if repeated { continue }
        var p = 0
        while let term = nextWord(page, &p) {
            if page[term].elementsEqual(query[wanted]) {
                score += 1
                break
            }
        }
    }
    return score
}
