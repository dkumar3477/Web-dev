const StudentDetails = (StudentData) => {
    return (
        <>
        <div>

            <div className = "border rounded-2xl"> Student details</div>
          <p>
            <span className="font-bold"> Name : </span>
            <span>{StudentData.Name}</span>
          </p>
          <p>
            <span className="font-bold"> Age : </span>
            <span>{StudentData.Age}</span>
          </p>
          
        </div>
         
        </>
    )
}

export default StudentDetails;