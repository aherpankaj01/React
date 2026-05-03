 // let [student, setStudent] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://placementstracker-4.onrender.com/api/students")
//       .then((res) => {
//         setStudent(res.data);
//       })
//       .catch(() => {
//         alert("something is wrong...");
//       });
//   }, []);

//   return (
//     <>
//       <Card variant="oulined">
//         <div style={styles.container}>
//           {student.map((ele) => (
//             <div key={ele.student_id}>
//               <img src={ele.personal_info.profile_image} alt="profile" />

//               <h3>{ele.personal_info.full_name}</h3>
//               <p>
//                 <b>{ele.student_id}</b>
//               </p>

//               <p>
//                 <b>
//                   {" "}
//                   Gender:
//                   {ele.personal_info?.gender}
//                 </b>
//               </p>

//               <p>
//                 <b>
//                   {" "}
//                   DOB:
//                   {ele.personal_info?.date_of_birth}
//                 </b>
//               </p>
//               <p>
//                 <b>Dept:</b> {ele.academic_info?.department}
//               </p>
//               <p>
//                 <b>CGPA:</b> {ele.academic_info?.cgpa}
//               </p>

//               <p>
//                 <b>Status:</b> {ele.placement_status}
//               </p>

//               <p>
//                 <b>Skills:</b> {ele.skills?.programming?.join(", ") || "N/A"}
//               </p>
//             </div>
//           ))}
//         </div>
//       </Card>
//     </>
//   );
// }

// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: "20px",
//     justifyContent: "center",
//   },
//   card: {
//     width: "250px",
//     padding: "15px",
//     border: "1px solid #ccc",
//     borderRadius: "10px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
//     textAlign: "center",
//   },
//   image: {
//     width: "100px",
//     height: "100px",
//     borderRadius: "50%",
//     objectFit: "cover",
//   },
// };