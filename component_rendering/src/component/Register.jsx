const Register = () => {

     function takeinput(event) {
    console.log(event.target.value);
  }
  
  return (
    <>
      <div>Register</div>
      <input type="text" name="sometext" onChange={takeinput}/>
    </>
  )
}

export default Register ;