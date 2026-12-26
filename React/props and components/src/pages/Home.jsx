import StudentDetails from "../component/StudentDetails";

const Home = () => {
    return (
        <>
          <div>This is Home page</div>
          <StudentDetails Name ="ABCD" age="21"/> 
          <StudentDetails Name ="EFGH" age="22"/> 
          <StudentDetails Name ="IJKL" age="23"/> 
        </>
    )
}

export default Home;