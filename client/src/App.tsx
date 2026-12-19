import { useState, type FormEvent } from "react";

type Activity = {
  id: number;
  title: string;
  location: string;
  startsAt: number;
  slots: number;
};
const blank = { title: "", location: "", startsAt: "", slots: "" };
const hour = 3600000;
const format = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function examples(): Activity[] {
  const now = Date.now();
  return [
    {
      id: 2,
      title: "晚餐一起吃火鍋",
      location: "淡江大學校門口",
      startsAt: now + 3 * hour,
      slots: 3,
    },
    {
      id: 1,
      title: "期末考讀書會",
      location: "圖書館一樓",
      startsAt: now + 24 * hour,
      slots: 2,
    },
  ];
}
const fields = [
  ["title", "活動名稱", "text", "例如：下課一起打羽球"],
  ["location", "集合地點", "text", "例如：體育館一樓"],
  ["startsAt", "開始時間（台灣時間）", "datetime-local", ""],
  ["slots", "招募人數", "number", "還缺幾人？"],
] as const;

export default function App() {
  const [activities, setActivities] = useState(examples);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState(blank);
  const [message, setMessage] = useState("");
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const title = form.title.trim(),
      location = form.location.trim();
    const slots = Number(form.slots);
    const startsAt = Date.parse(form.startsAt + "+08:00");
    const now = Date.now();
    const issues = { ...blank };
    if (!title || [...title].length > 40)
      issues.title = "請輸入 1～40 字的活動名稱";
    if (!location || [...location].length > 60)
      issues.location = "請輸入 1～60 字的集合地點";
    if (
      !Number.isFinite(startsAt) ||
      startsAt <= now ||
      startsAt > now + 72 * hour
    )
      issues.startsAt = "請選擇未來 72 小時內的時間";
    if (!Number.isInteger(slots) || slots < 1 || slots > 10)
      issues.slots = "請輸入 1～10 的整數";
    setErrors(issues);
    if (Object.values(issues).some(Boolean)) return;
    const activity = {
      id: activities.length + 1,
      title,
      location,
      startsAt,
      slots,
    };
    // 新活動放在第一筆，保留原本的活動
    setActivities((previous) => [activity, ...previous]);
    setForm(blank);
    setMessage("發布成功！" + title + " 已加入最新揪團。");
  }
  return (
    <main>
      <header>
        <b>CampusLink</b>
        <span>淡江大學　/　校園即時揪團平台</span>
      </header>
      <section>
        <h1>臨時起意，隨時成團。</h1>
        <p>
          找人一起運動、吃飯或讀書。發布未來 72 小時內的活動，招募 1～10
          位同學。
        </p>
      </section>
      <form onSubmit={handleSubmit} noValidate>
        <h2>發起揪團</h2>
        <div className="fields">
          {fields.map(([key, label, type, hint]) => (
            <label key={key}>
              {label}
              <input
                type={type}
                required
                placeholder={hint}
                value={form[key]}
                aria-invalid={!!errors[key]}
                min={key === "slots" ? 1 : undefined}
                max={key === "slots" ? 10 : undefined}
                onChange={(e) => {
                  setForm({ ...form, [key]: e.target.value });
                  setErrors({ ...errors, [key]: "" });
                  setMessage("");
                }}
              />
              {errors[key] && <small role="alert">{errors[key]}</small>}
            </label>
          ))}
          <button>發布揪團</button>
        </div>
        <div role="status">{message}</div>
      </form>
      <h2>
        最新揪團　<span>{activities.length} 筆活動</span>
      </h2>
      {activities.map((a) => (
        <article key={a.id}>
          <time>{format.format(a.startsAt)}</time>
          <div>
            <strong>{a.title}</strong>
            <p>{a.location}</p>
          </div>
          <em>招募中 · 還缺 {a.slots} 人</em>
        </article>
      ))}
      <footer>本機試用版 · 重新整理後只保留兩筆範例活動，尚未開放報名。</footer>
    </main>
  );
}
