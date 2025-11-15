import '../conectAi/conectAi.scss';
import '../conectAi/conectAi-mobile.scss'

function ConectAi() {
    return (
        <div className="conect-ai">
            <div className="conect-ai__wrapper">
                <h1 className='conect-ai__title'>Bнедрим ИИ-поиск от 2 недель</h1>
                <button className='conect-ai__btn'>Получить план внедрения</button>
            </div>
            <div className="conect-ai__boxes">
                <div className="conect-ai__box">
                    <div className="conect-ai__number-wrapper">
                        <div className="conect-ai__number">1</div>
                    </div>
                    <div className="conect-ai__text">
                        <div className="conect-ai__text-up">Подключение источников</div>
                        <div className="conect-ai__text-down">
                            Интегрируем с 1С, SharePoint, файловыми хранилищами за 1-2 дня
                        </div>
                    </div>
                </div>
                <div className="conect-ai__box">
                    <div className="conect-ai__number-wrapper">
                        <div className="conect-ai__number">2</div>
                    </div>
                    <div className="conect-ai__text">
                        <div className="conect-ai__text-up">Обучение ИИ</div>
                        <div className="conect-ai__text-down">
                            Система индексирует документы и строит связи между ними
                        </div>
                    </div>
                </div>
                <div className="conect-ai__box">
                    <div className="conect-ai__number-wrapper">
                        <div className="conect-ai__number">3</div>
                    </div>
                    <div className="conect-ai__text">
                        <div className="conect-ai__text-up">Настройка доступов</div>
                        <div className="conect-ai__text-down">
                            Настраиваем права, обучаем команду, запускаем в работу
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConectAi;