const Signin = ({ params }: { params: { signin: string[] } }) => {
  console.log(params);

  return <div>Signin: {params["signin"][0]}</div>;
};
export default Signin;
