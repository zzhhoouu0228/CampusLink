import { useState, type FormEvent } from "react"

type Book = { id: number; title: string; price: number }

const initialBooks: Book[] = [
  { id: 2, title: "網路程式設計", price: 320 },
  { id: 1, title: "微積分（上）", price: 150 },
]

export default function App() {
  const [books, setBooks] = useState(initialBooks)
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [message, setMessage] = useState("")

  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const amount = Number(price)
    if (!title.trim()) {
      setMessage("請填寫書名")
      return
    }
    if (!/^\d+$/.test(price) || !Number.isSafeInteger(amount) || amount < 1) {
      setMessage("售價請填 1 元以上的整數")
      return
    }

    // 目前只能新增，因此用筆數加一當作暫時的編號。
    const book = { id: books.length + 1, title: title.trim(), price: amount }
    setBooks([book, ...books])
    setMessage(`已刊登《${book.title}》`)
    setTitle("")
    setPrice("")
  }

  return (
    <main>
      <header><strong>CampusBook</strong><span>校園二手書</span></header>
      <h1>讓課本找到下一位讀者</h1>
      <div className="columns">
        <form onSubmit={publish}>
          <h2>刊登二手書</h2>
          <label>書名
            <input value={title} placeholder="例如：資料結構"
              onChange={e => setTitle(e.target.value)} />
          </label>
          <label>售價（元）
            <input value={price} inputMode="numeric" placeholder="例如：200"
              onChange={e => setPrice(e.target.value)} />
          </label>
          <button>刊登</button>
          <div role="status">{message}</div>
        </form>
        <section>
          <h2>最新刊登 <small>共 {books.length} 本</small></h2>
          <ul>
            {books.map(book => (
              <li key={book.id}>
                <i aria-hidden="true">{String(book.id).padStart(2, "0")}</i>
                <b>{book.title}</b>
                <span>NT$ {book.price}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <footer>課堂示範 · 資料暫存在這個分頁，重新整理會回到最初兩本書。</footer>
    </main>
  )
}
