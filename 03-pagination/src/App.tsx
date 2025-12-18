import "./styles.css";
import { useState, useEffect } from "react";


export interface Item {
  id: number;
  title: string;
  images: string[];
}

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const MAX_ITEMS_PER_PAGE = 10;
  let start = currentIndex * MAX_ITEMS_PER_PAGE;
  let end = (currentIndex + 1) * MAX_ITEMS_PER_PAGE;

  useEffect(() => {
    fetchData();
  }, []);



  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=200");
    const data = await response.json();
    console.log(data?.products);
    setItems(data?.products);
  };

  return (
    <div className="App">
      <h1> Pagination </h1>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          width: "100%",
          gap: "10px",
        }}
      >
        {items.slice(start, end).map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid black",
              width: "100px",
            }}
          >
            <img
              src={item.images[0]}
              style={{ height: "100px", width: "100px" }}
            />
            {item?.title}
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex == 0}
        >
          prev
        </button>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {Array.from({ length: Math.ceil(items.length / 10) }).map(
            (_, idx) => (
              <div key={idx}>
                <button onClick={() => setCurrentIndex(idx)}>{idx + 1}</button>
              </div>
            )
          )}
        </div>

        <button
          onClick={() => setCurrentIndex(currentIndex + 1)}
          disabled={currentIndex == Math.floor(items.length / 10)}
        >
          next
        </button>
      </div>
    </div>
  );
}
