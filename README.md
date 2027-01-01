# 링크나무

프로필과 여러 링크를 한 페이지에 모아 하나의 URL로 공유하는 link in bio 서비스입니다.

## 기술 스택

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- MongoDB
- Vercel 배포

## 시작하기

1. 의존성을 설치합니다.

   ```bash
   npm install
   ```

2. `.env.example`을 `.env.local`로 복사하고 MongoDB 연결 문자열을 설정합니다.

   ```env
   MONGODB_URI=your-mongodb-connection-string
   ```

3. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 사용 가능한 명령

- `npm run dev`: 개발 서버 실행
- `npm run lint`: ESLint 검사
- `npm run build`: 프로덕션 빌드
