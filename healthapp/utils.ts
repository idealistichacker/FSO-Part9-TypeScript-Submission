// utils.ts

// 辅助函数：判断是不是合法的数字
export const isNotNumber = (argument: unknown): boolean =>
  isNaN(Number(argument));

// 1. BMI 命令行参数接口
interface BmiArguments {
  height: number;
  weight: number;
}

// 解析 BMI 命令行参数
export const parseBmiArguments = (args: string[]): BmiArguments => {
  // process.argv 的前两个元素是 node 路径和脚本路径，所以从第三个（索引 2）开始才是我们的输入
  if (args.length < 4) throw new Error('Not enough arguments! Please provide height and weight.');
  if (args.length > 4) throw new Error('Too many arguments! Only height and weight are allowed.');

  if (!isNotNumber(args[2]) && !isNotNumber(args[3])) {
    return {
      height: Number(args[2]),
      weight: Number(args[3])
    };
  } else {
    throw new Error('Provided values were not numbers!');
  }
};

// 2. 运动计算器命令行参数接口
interface ExerciseArguments {
  target: number;
  dailyHours: number[];
}

// 解析 运动计算器 命令行参数
export const parseExerciseArguments = (args: string[]): ExerciseArguments => {
  if (args.length < 4) throw new Error('Not enough arguments! Please provide at least a target and one day of exercise.');

  // 第一个参数是 target (索引 2)
  const target = args[2];
  // 后面剩下所有的参数都是每日运动小时数 (从索引 3 开始切片)
  const dailyHoursArgs = args.slice(3);

  if (isNotNumber(target)) {
    throw new Error('The target value must be a number!');
  }

  // 校验数组里的每一个值是否都是合法数字
  const hasInvalidNumber = dailyHoursArgs.some(arg => isNotNumber(arg));
  if (hasInvalidNumber) {
    throw new Error('All exercise hours must be valid numbers!');
  }

  return {
    target: Number(target),
    dailyHours: dailyHoursArgs.map(arg => Number(arg))
  };
};