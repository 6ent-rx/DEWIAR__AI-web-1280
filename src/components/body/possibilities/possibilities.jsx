import '../possibilities/possibilities.scss';
import '../possibilities/possibilities-mobile.scss'

function Possibilities() {
    return (
        <div className='possibilities'>
            <h1 className='possibilities__title'>Что умеет Dewiar AI</h1>
            <h2 className='possibilities__subtitle'>
                Превращаем корпоративный хаос в структурированную систему знаний
            </h2>
            <div className="possibilities__wrapper">
                <div className="possibilities__box">
                    <div className="possibilities__box-up">
                        <img className="possibilities__icon" src="/icons/lightning-black.svg" alt="lightning" />
                        <div className="possibilities__label">Умный поиск</div>
                        <div className="possibilities__description">Находит документы по смыслу, а не
                            только по названию. Показывает
                            точную цитату и связанные файлы.</div>
                    </div>
                    <div className="possibilities__box-down">
                        <div className="possibilities__support-heading">Поддерживает:</div>
                        <div class="possibilities__support-list">
                            Word • PDF • Excel • 1С • Confluence • SharePoint
                        </div>
                    </div>
                </div>

                <div className="possibilities__box">
                    <div className="possibilities__box-up">
                        <img className="possibilities__icon" src="/icons/cube-black.svg" alt="cube" />
                        <div className="possibilities__label">База знаний</div>
                        <div className="possibilities__description">
                            Работает вместе с ИИ, чтобы находить точные ответы
                        </div>
                    </div>
                    <div className="possibilities__box-down">
                        <div className="possibilities__support-heading">Возможности</div>
                        <div class="possibilities__support-list">
                            Версионность • Права доступа • История изменений
                        </div>
                    </div>
                </div>

                <div className="possibilities__box">
                    <div className="possibilities__box-up">
                        <img className="possibilities__icon" src="/icons/chek-black.svg" alt="chek" />
                        <div className="possibilities__label">100% Безопасность</div>
                        <div className="possibilities__description">
                            Данные остаются внутри компании.
                            Полное шифрование, детальный аудит,
                            соответствие всем требованиям.
                        </div>
                    </div>
                    <div className="possibilities__box-down possibilities__box-down-small">
                        <div className="possibilities__support-heading">Гарантии:</div>
                        <div class="possibilities__support-list">
                            On-premise • VPC • GDPR • Аудит доступа
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Possibilities;