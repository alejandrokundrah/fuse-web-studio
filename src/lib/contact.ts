/** A mailto link that opens the visitor's email app with the message filled in. */
export function contactMailto(email: string, name: string, message: string) {
 const subject = `FUSE — ${name.trim()}`;
 const body = `${message.trim()}\n\n${name.trim()}`;
 return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
