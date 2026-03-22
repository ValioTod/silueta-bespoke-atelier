---
marp: true
theme: default
paginate: true
header: "Encoding vs Encryption vs Hashing"
footer: "Valio Tod"
---

<!-- _class: lead -->

# Encoding vs Encryption vs Hashing

### Understanding the differences, use cases, and trade-offs

**Valio Tod**

---

## Agenda

- What is **Encoding**? — definition, properties, examples
- What is **Encryption**? — definition, types, examples
- What is **Hashing**? — definition, properties, examples
- **Comparison table** — side-by-side overview
- **Common mistakes & trade-offs** — what NOT to do
- **Resources** — further reading

---

## What is Encoding?

> Transforming data from one format to another for interoperability or transport

**Key properties:**
- ✅ Easily **reversible by anyone** — no key needed
- ❌ **Not** a security mechanism
- Purpose: **data compatibility**, not confidentiality

**Common schemes:**

| Scheme | Used for |
|--------|----------|
| Base64 | Binary data in text contexts (email, JSON) |
| URL encoding | Safe characters in URLs |
| UTF-8 / ASCII | Text character representation |
| Hex | Binary data as readable hex strings |

---

## Encoding: Practical Example

```python
import base64

original = b"Hello, World!"
encoded = base64.b64encode(original)
print("Encoded:", encoded)  # b'SGVsbG8sIFdvcmxkIQ=='

decoded = base64.b64decode(encoded)
print("Decoded:", decoded)  # b'Hello, World!'
```

```python
from urllib.parse import quote, unquote

url = "https://example.com/search?q=hello world&lang=en"
encoded_url = quote(url, safe=':/?=&')
print("Encoded URL:", encoded_url)
# https://example.com/search?q=hello%20world&lang=en

decoded_url = unquote(encoded_url)
print("Decoded URL:", decoded_url)
```

---

## What is Encryption?

> Converting plaintext into ciphertext using an algorithm and a **key**

**Key properties:**
- 🔑 **Reversible only with the correct key**
- Purpose: **confidentiality** — keeping data secret from unauthorized parties
- Without the key → data is unreadable

**Two main types:**

```
Symmetric:   [Plaintext] --[key]--> [Ciphertext] --[same key]--> [Plaintext]

Asymmetric:  [Plaintext] --[public key]--> [Ciphertext] --[private key]--> [Plaintext]
```

---

## Encryption Types

### 🔐 Symmetric Encryption
- **Same key** encrypts and decrypts
- Algorithms: **AES**, ChaCha20
- Fast — suitable for bulk data encryption
- Challenge: secure key distribution

### 🔑 Asymmetric Encryption
- **Public key** encrypts, **private key** decrypts
- Algorithms: **RSA**, ECC
- Used for key exchange and digital signatures
- Slower than symmetric

**Use cases:** HTTPS/TLS, encrypted messaging, database encryption, file encryption

---

## Encryption: Practical Example

```python
from cryptography.fernet import Fernet

# Generate a key (symmetric — keep this secret!)
key = Fernet.generate_key()
cipher = Fernet(key)

# Encrypt
plaintext = b"Sensitive data"
ciphertext = cipher.encrypt(plaintext)
print("Ciphertext:", ciphertext)
# b'gAAAAAB...' (looks like random noise without the key)

# Decrypt (only possible with the correct key)
decrypted = cipher.decrypt(ciphertext)
print("Decrypted:", decrypted)
# b'Sensitive data'
```

> Fernet uses AES-128 in CBC mode under the hood — a battle-tested symmetric algorithm.

---

## What is Hashing?

> Transforming input of any size into a **fixed-size digest** using a one-way mathematical function

**Key properties:**
- 🚫 **One-way / irreversible** — cannot recover the original data
- ✅ **Deterministic** — same input always produces same output
- ✅ **Avalanche effect** — tiny input change → completely different hash
- ✅ **Collision-resistant** — hard to find two inputs with the same hash

**Common algorithms:**

| Algorithm | Status | Use case |
|-----------|--------|----------|
| MD5 | ⚠️ Weak | Checksums only (not security) |
| SHA-256 | ✅ Good | File integrity, digital signatures |
| SHA-3 | ✅ Good | Modern alternative to SHA-2 |
| bcrypt / Argon2 | ✅ Best | Password storage |

---

## Hashing: Practical Example

```python
import hashlib

data = b"my_secret_password"
hash_hex = hashlib.sha256(data).hexdigest()
print("SHA-256:", hash_hex)
# 9b8769a4a742959a2d0298c36fb70623f2a2d0d53...(64 hex chars)
```

```python
import bcrypt

password = b"my_secret_password"
salt = bcrypt.gensalt()          # random salt prevents rainbow table attacks
hashed = bcrypt.hashpw(password, salt)
print("Bcrypt hash:", hashed)

# Verification — never compare hashes manually!
is_valid = bcrypt.checkpw(password, hashed)
print("Password valid:", is_valid)  # True
```

> bcrypt is intentionally slow to resist brute-force attacks — unlike SHA-256.

---

## Comparison Table

| Aspect | Encoding | Encryption | Hashing |
|---|---|---|---|
| **Purpose** | Data format conversion | Confidentiality | Integrity / verification |
| **Reversible?** | Yes (by anyone) | Yes (with key) | No (one-way) |
| **Key required?** | No | Yes | No |
| **Security goal?** | None | Secrecy | Integrity |
| **Examples** | Base64, URL, UTF-8 | AES, RSA | SHA-256, bcrypt |
| **Use cases** | Data transport | Secure communication | Password storage, checksums |

```
                   REVERSIBLE?      KEY NEEDED?
Encoding   ──────►    Yes              No       ──► Transport only
Encryption ──────►    Yes             Yes       ──► Confidentiality
Hashing    ──────►    No               No       ──► Integrity / Passwords
```

---

## Common Mistakes & Trade-offs

**❌ Mistakes to avoid:**
- Using **Base64 to "hide" passwords** — encoding ≠ encryption; anyone can decode it
- Using **MD5 or SHA-1** for password hashing — too fast → easy to brute-force
- **Storing encryption keys** alongside the encrypted data — defeats the purpose
- Confusing **hashing with encryption** — hashes are NOT reversible
- Using **ECB mode** with AES — patterns in data are preserved (use AES-GCM or CBC)

**✅ Best practices:**
- Passwords → **bcrypt** or **Argon2**
- Sensitive data at rest/transit → **AES** (symmetric) or **RSA/ECC** (asymmetric)
- Data transport/interoperability → **Base64** or URL encoding

**⚖️ Trade-offs:**
- Security ↔ Performance (bcrypt is slow by design)
- Complexity ↔ Ease of use (asymmetric crypto is harder to implement)
- Key management overhead — losing the key means losing the data

---

## Resources

- 📄 [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- 🐍 [Python `cryptography` library docs](https://cryptography.io/en/latest/)
- 🌐 [MDN: Base64 encoding](https://developer.mozilla.org/en-US/docs/Glossary/Base64)
- 🔒 [NIST Cryptographic Standards](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines)
- 📝 [Auth0 Blog: Encoding, Encryption, Hashing](https://auth0.com/blog/encoding-encryption-hashing/)
