import GlobalStyle from "./styles/global";
import styled from "styled-components";
import From from "./components/Form.js"
import Grid from "./components/Grid.js"
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Container = styled.div`
  width: 100vw;
  height: 800px;
  margin: 20px;
  display: flex;
  flex-direction: column;
  align-items:center;
  gap:10px;
`;

const Title = styled.h2``;

function App() {
  
  return (
    <>
    <Container>
      <Title>USUÁRIOS</Title>
      <From/>
      <Grid/>
    </Container>
    <ToastContainer autoClose={3000} position={toast.POSITION.BOTTOM_LEFT} />
    <GlobalStyle/>
    </>
  );
}

export default App;
