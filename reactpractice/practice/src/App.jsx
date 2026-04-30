import { useState, useEffect } from "react";
import { Virtuoso } from "react-virtuoso";
import {useForm} from "react-hook-form"
function App() {
//   const [data, setData] = useState([]);
//   const [page, setPage] = useState(1);
const {register, handleSubmit, watch, formState: {errors, isSubmitting}} =useForm();
//   const itemsPerPage = 10;

//   useEffect(() => {
//     async function fetchData() {
//       const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//       const res = await response.json();
//       setData(res);
//     }
//     fetchData();
//   }, []);

//   const start = (page - 1) * itemsPerPage;
//   const currentData = data.slice(start, start + itemsPerPage);
//   const totalPages = Math.ceil(data.length / itemsPerPage);
// if (!data.length) return <div>Loading...</div>;
async function onSubmit(data){
  await new Promise((resolve) => setTimeout(resolve, 5000));
  console.log("data is here:", data); 
}
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>First Name: </label>
        <input
        {...register("first name:")} >
        </input>
      </div>
      <input type="submit" disabled={isSubmitting} 
      value={isSubmitting ? "submitting" : "Submit"}/>
    </form>
    // <div style={{ height: "100vh" }}>
    //   <Virtuoso
    //     style={{ height: "100%" }}
    //     totalCount={data.length}
    //     itemContent={(index) => {
    //       const item = data[index];

    //       return (
    //         <div
    //           style={{
    //             padding: "12px",
    //             borderBottom: "1px solid #ddd"
    //           }}
    //         >
    //           <strong>{item?.id}</strong>: {item?.body}
    //         </div>
    //       );
    //     }}
    //   />
    // </div>
    // <div>
    //   {currentData.map((item) => (
    //     <div key={item.id}>
    //       {item.id}: {item.body}
    //     </div>
    //   ))}

    //   <button disabled={page === 1} onClick={() => setPage(page - 1)}>
    //     Prev
    //   </button>

    //   <span> {page} / {totalPages} </span>

    //   <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
    //     Next
    //   </button>
    // </div>
  );
}

export default App;