import { MoveRight, Play } from "lucide-react";
import "./Hero.scss";

function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero">
          <div className="hero-text">
            <h5>THE NOIR GUARDIAN</h5>
            <h1>
              DARKNESS <br />
              SERVES <br /> <span>JUSTICE</span>
            </h1>
            <p>
              When the city sleeps and the law looks away, one figure steps into
              the rain. He doesn't wear a <br /> badge — he wears the night
              itself..
            </p>

            <div className="hero-bn">
              <button>
                VIEW HIS CASES
                <MoveRight />
              </button>
              <h3>
                <Play size={15} color="white" /> WATCH STORY
              </h3>
            </div>
          </div>    
        </div>
      </div>
    </section>
  );
}
export default Hero;
