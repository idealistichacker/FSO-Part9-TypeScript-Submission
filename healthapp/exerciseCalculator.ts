// 1. 核心契约：定义返回结果对象的接口 (Interface)
interface Result {
  periodLength: number;      // 总天数
  trainingDays: number;      // 实际训练天数
  success: boolean;          // 是否达到目标
  rating: number;            // 评分 (1-3)
  ratingDescription: string; // 评分描述
  target: number;            // 原始目标值
  average: number;           // 平均每天运动时间
}

// 2. 核心函数：计算运动成效
const calculateExercises = (dailyHours: number[], target: number): Result => {
  const periodLength = dailyHours.length;
  
  // 找出所有运动时间大于 0 的日子
  const trainingDays = dailyHours.filter(hours => hours > 0).length;
  
  // 计算总时间并求平均值
  const totalHours = dailyHours.reduce((sum, hours) => sum + hours, 0);
  const average = totalHours / periodLength;
  
  const success = average >= target;

  // 自定义评分机制 (1-3分)
  let rating: number;
  let ratingDescription: string;

  // 少女的评分算法：
  // 达到或超过目标 -> 3分 (太强了！)
  // 没达到但达到了目标的 80% 以上 -> 2分 (还不错，继续加油)
  // 低于目标的 80% -> 1分 (有点偷懒哦)
  if (average >= target) {
    rating = 3;
    ratingDescription = 'fantastic job, you met your goal!';
  } else if (average >= target * 0.8) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  } else {
    rating = 1;
    ratingDescription = 'you need to work harder to achieve your goal';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
};

// 3. 硬编码测试用例 (严格对照题目给出的数据)
const testDailyHours = [3, 0, 2, 4.5, 0, 3, 1];
const testTarget = 2;

console.log(calculateExercises(testDailyHours, testTarget));