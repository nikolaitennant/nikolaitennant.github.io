import Foundation
import FoundationModels

struct Request: Decodable {
    let instructions: String
    let input: String
}

@Generable
struct TopicSelection {
    @Guide(description: "Up to three topic IDs from the source catalogue, in order of relevance. Use an empty list for unrelated questions.")
    let ids: [String]
}

struct Lookup: Encodable {
    let tool = "lookup_portfolio"
    let ids: [String]
}

do {
    let data = FileHandle.standardInput.readDataToEndOfFile()
    let request = try JSONDecoder().decode(Request.self, from: data)
    guard SystemLanguageModel.default.availability == .available else {
        FileHandle.standardError.write(Data("The on-device language model is unavailable.\n".utf8))
        exit(1)
    }

    let session = LanguageModelSession(instructions: request.instructions)
    let options = GenerationOptions(temperature: 0.15, maximumResponseTokens: 300)
    if request.instructions.contains("lookup_portfolio") {
        let response = try await session.respond(to: request.input, generating: TopicSelection.self, options: options)
        let result = try JSONEncoder().encode(Lookup(ids: Array(response.content.ids.prefix(3))))
        FileHandle.standardOutput.write(result)
    } else {
        let response = try await session.respond(to: request.input, options: options)
        print(response.content)
    }
} catch {
    FileHandle.standardError.write(Data("The on-device model could not complete this request.\n".utf8))
    exit(1)
}
