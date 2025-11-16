import { Link } from "react-router-dom";
import '../footer/footer.scss'
import '../footer/footer-mobile.scss';

function Footer() {
    return (
        <div className='footer'>
            <div className="footer__wrapper">
                <div className="footer__logo">
                    <Link className='footer__logo-wrapper-icon'>
                        <img className='footer__logo-icon' src="\icons\logo.svg" alt="logo-icon" />
                    </Link>
                    <Link className="footer__logo-text">
                        dewiar ai
                    </Link>
                </div>
                <div className="footer__contacts">
                    <h2 className="footer__contacts-title">Контакты</h2>
                    <div className="footer__contacts-wrapper">
                        <p className="footer__contacts-name">ООО «Девиар ЭйАй»</p>
                        <p className="footer__contacts-address">
                            222210, Минская область, Смолевичский район, Китайско-Белорусский промышленный парк «Великий камень»
                        </p>
                        <p className="footer__contacts-inn">УНН 691703014</p>
                    </div>
                </div>
                <div className="footer__partners">
                    <div className="footer__partners-title">Партнерам</div>
                    <div className="footer__partners-wrapper">
                        <Link className='footer__partners-link'>
                            Пользовательское соглашение
                        </Link>
                        <Link className='footer__partners-link'>
                            Политика конфиденциальности
                        </Link>
                        <Link className='footer__partners-link'>
                            Политика обработки файлов cookies
                        </Link>
                        <Link className='footer__partners-link'>
                            Пользовательское соглашение
                        </Link>
                    </div>
                </div>
                <div className="footer__social">
                    <div className="footer__social-media">
                        <div className="footer__social-media-title">social media</div>
                        <div className="footer__social-media-wrapper">
                            <Link className="footer__social-media-link">
                                <img src='/icons/linkedIn.svg' alt='linkedIn' className="footer__social-icon" />
                            </Link>
                            <Link className="footer__social-media-link">
                                <img src='/icons/telegram.svg' alt='telegram' className="footer__social-icon" />
                            </Link>
                            <Link className="footer__social-media-link">
                                <img src='/icons/instagram.svg' alt='instagram' className="footer__social-icon" />
                            </Link>
                        </div>
                    </div>
                    <div className="footer__social-email">
                        <div className="footer__social-email-title">email</div>
                        <Link className="footer__social-email-link">
                            ceo@dewiar.com
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;