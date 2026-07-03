// index.ts
import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { isNotNumber } from './utils.ts';

const app = express();

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

// 新增 BMI Web 接口
app.get('/bmi', (req, res) => {
  const height = req.query.height;
  const weight = req.query.weight;

  // 数据安全网：如果参数缺失，或者不是合法的数字，立即拦截并返回 400 Bad Request
  if (!height || !weight || isNotNumber(height) || isNotNumber(weight)) {
    res.status(400).json({
      error: 'malformatted parameters'
    });
    return; // 显式退出，防止继续往下执行
  }

  const heightNum = Number(height);
  const weightNum = Number(weight);
  
  const bmiResult = calculateBmi(heightNum, weightNum);

  // 返回符合题目规范的 JSON 对象
  res.json({
    weight: weightNum,
    height: heightNum,
    bmi: bmiResult
  });
});

const PORT = 3004;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});