type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return user.age !== undefined && user.age >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
// error TS18048: 'user.age' is possibly 'undefined'.
// error เกิดจากการไม่มี variable age ใน object เมื่อต้องการ return