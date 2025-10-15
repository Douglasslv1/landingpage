import Style from "./style.module.css";
import Logo from "../img/douglas.jpeg";



const Page1 = () => {
  return (
    <header>
      <section className={Style.Boddy}>
        <div className={Style.Sumary}>
          <h1>Quem Sou eu?</h1>
          <h3>
            Sou arquiteto de formação e profissional em transição para o
            universo da tecnologia. Desde 2023 venho aprimorando minhas
            habilidades em desenvolvimento web, com formações em Front-End e
            Back-End (Python). Hoje, atuo como administrador de LMS no Aponti
            Recife, onde aplico tecnologia e design para criar experiências
            digitais funcionais e intuitivas.
          </h3>
          <button className={`${Style.button} ${Style.type1}`}>
            <span class={Style.btn_txt}>Me contate agora!</span>
          </button>
        </div>
        <div className={Style.Avatar}>
          <img src={Logo} alt="Imagem de referência" />
        </div>
      </section>
      <div className={Style.Tecnology}>
        <h3>Html</h3>
        <h3>Css</h3>
        <h3>JavaScript</h3>
        <h3>React</h3>
        <h3>Python</h3>
      </div>
    </header>
  );
};

export default Page1;
