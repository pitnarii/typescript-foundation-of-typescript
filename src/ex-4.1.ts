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
// ต้องใส่ เงื่อนไข ให้กับ user.age ว่าเป็น number ก่อนถึงจะสามารถเปรียบเทียบกับ 18 ได้
