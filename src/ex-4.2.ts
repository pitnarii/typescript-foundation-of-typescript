function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase()
  } else {
    return "Not a string"
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// error TS18046: 'data' is of type 'unknown'.
//  เพราะว่า unknown ไม่ามารถ compile ได้ ุถ้า variable ไม่มีการครวจสอบ type