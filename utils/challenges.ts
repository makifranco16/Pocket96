export const generateCode = () => String(Math.floor(1000 + Math.random()*9000));
export function generateMath() { const a=Math.floor(Math.random()*10)+3; const b=Math.floor(Math.random()*8)+1; const subtract=Math.random()>.5; return { question:`${a} ${subtract?'-':'+'} ${b} = ?`, answer:String(subtract?a-b:a+b) }; }
