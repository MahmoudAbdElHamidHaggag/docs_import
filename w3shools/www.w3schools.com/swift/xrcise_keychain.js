qobjects = [
  {
    question: "Which function reads a secret from the Keychain?",
    options: [
      "SecItemAdd",
      "SecItemCopyMatching",
      "SecItemDelete"
    ],
    correct: [1]
  },
  {
    draganddroptext: "let q: [String: Any] = [ kSecAttrService as String: \"com.example.auth\", kSecAttrAccount as String: \"session\", kSecClass as String: ___ ]",
    draganddropquestion: "Fill in the class used for generic passwords:",
    options: [
      "kSecClassGenericPassword",
      "kSecClassInternetPassword",
      "kSecClassKey"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_keychain1.htm"
  }
]
