import { Menu } from "lucide-react";
import "./Header.scss";

function Header() {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header-st">
            <img src="/spider.png" alt="logo" />
            <h1>Shadow- <span> Man </span></h1>
          </div>
          <div className="header-text">
            <main>
              <ol>
                <li>
                  <a href="#Home">Cases</a>
                </li>
                <li>
                  <a href="#Home"> About</a>
                </li>
                <li>
                  <a href="#Home">Powers</a>
                </li>
                <li>
                  <a href="#Home">Contact</a>
                </li>
              </ol>
            </main>
          </div>
          <div className="head-btn">
            <button>JOIN THE WATCH</button>
            <Menu color="black~"/>
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;
