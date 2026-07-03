// bmiCalculator.ts
import { parseBmiArguments } from './utils.ts';

export const calculateBmi = (heightCm: number, weightKg: number): string => {
  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);

  if (bmi < 16.0) return 'Underweight (Severe thinness)';
  if (bmi >= 16.0 && bmi < 17.0) return 'Underweight (Moderate thinness)';
  if (bmi >= 17.0 && bmi < 18.5) return 'Underweight (Mild thinness)';
  if (bmi >= 18.5 && bmi < 25.0) return 'Normal range';
  if (bmi >= 25.0 && bmi < 30.0) return 'Overweight (Pre-obese)';
  if (bmi >= 30.0 && bmi < 35.0) return 'Obese (Class I)';
  if (bmi >= 35.0 && bmi < 40.0) return 'Obese (Class II)';
  return 'Obese (Class III)';
};

// 💡 关键机制：判断该文件是直接被命令行运行，还是被其他模块 import
if (process.argv[1] === import.meta.filename) {
  try {
    const { height, weight } = parseBmiArguments(process.argv);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
  }
}