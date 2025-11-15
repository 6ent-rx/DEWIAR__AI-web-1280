import '../beforeAfter/beforeAfter.scss';
import '../beforeAfter/beforeAfter-mobile.scss'

function BeforeAfter() {
    return (
        <div className="before-after">
            <h1 className="before-after__title">До и <span>после</span> внедрения</h1>
            <h2 className='before-after__subtitle'>Что меняется в работе ваших сотрудников</h2>
            <div className="before-after__wrapper">
                <div className="before-after__column before-after__column-now">
                    <div className="before-after__column-title before-after__column-title-now">Сейчас у вас</div>
                    <div className="before-after__item before-after__item-now">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/board-black.svg" alt="board" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">2-4 часа на поиск</div>
                            <div className="before-after__text-down">
                                Сотрудники роются в папках, звонят коллегам, ищут "того парня,
                                который знает"
                            </div>
                        </div>
                    </div>
                    <div className="before-after__item before-after__item-now">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/experts-black.svg" alt="experts" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">Эксперты перегружены</div>
                            <div className="before-after__text-down">
                                К старшим коллегам очередь из вопросов, они не успевают
                                работать
                            </div>
                        </div>
                    </div>
                    <div className="before-after__item before-after__item-now">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/errore-black.svg" alt="errore" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">Ошибки и потери</div>
                            <div className="before-after__text-down">
                                Используют устаревшие версии, теряют данные при увольнении
                                ключевых людей
                            </div>
                        </div>
                    </div>
                </div>
                <div className="before-after__column before-after__column-down">
                    <div className="before-after__column-title before-after__column-title-down">Станет с <span>Dewiar AI </span></div>
                    <div className="before-after__item before-after__item-down">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/lightning-black.svg" alt="lightning" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">Ответ за 5 секунд</div>
                            <div className="before-after__text-down">
                                ИИ находит точный документ и показывает нужный абзац с
                                выделением
                            </div>
                        </div>
                    </div>
                    <div className="before-after__item before-after__item-down">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/cube-black.svg" alt="cube" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">Самообслуживание</div>
                            <div className="before-after__text-down">
                                90% вопросов решаются без привлечения экспертов
                            </div>
                        </div>
                    </div>
                    <div className="before-after__item before-after__item-down">
                        <div className="before-after__icon-wrppaer">
                            <img src="/icons/peaple-black.svg" alt="peaple" className="before-after__icon" />
                        </div>
                        <div className="before-after__text">
                            <div className="before-after__text-up">Всегда актуальная информация</div>
                            <div className="before-after__text-down">
                                Система знает последнюю версию и кто за что отвечает
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BeforeAfter;