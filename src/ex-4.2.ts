function processData(data: unknown): string {
  if (typeof data !== "string") {
    return "Not a string";
  }
  return data.toUpperCase();
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// ต้องใส่ เงื่อนไข ให้กับ data ว่าเป็น string ก่อนถึงจะสามารถเรียกใช้ method toUpperCase() ได้
