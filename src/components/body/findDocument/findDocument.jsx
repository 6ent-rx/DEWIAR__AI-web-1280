import '../findDocument/findDocument.scss'
import '../findDocument/findDocument-mobile.scss'

function FindDocument() {
    return (
        <div className="find-document">
            <div className="find-document__wrapper">
                <div className="find-document__left">
                    <div className="find-document__left-up">
                        <h1 className='find-document__left-title'>
                            Найдите любой документ <span>за cекунды</span>
                        </h1>
                        <div className="find-document__left-wrapper-text">
                            <p className="find-document__left-text">
                                ИИ-поиск по всем файлам компании: договорам, чертежам, регламентам.
                            </p>
                            <p className="find-document__left-text">
                                Больше никто не потеряется в корпоративном хаосе.
                            </p>
                        </div>
                        <div className="find-document__left-btn-wrapper">
                            <div className="find-document__left-btn find-document__left-btn-active">
                                <img src="/icons/lightning-white.svg" alt="lightning" className="find-document__left-btn-icon" />
                                <p className='find-document__left-btn-text'>получить демо</p>
                            </div>
                            <div className="find-document__left-btn">
                                <img src="/icons/cube-white.svg" alt="cube" className="find-document__left-btn-icon" />
                                <p className='find-document__left-btn-text'>как работает</p>
                            </div>
                            <div className="find-document__left-btn">
                                <img src="/icons/chek-white.svg" alt="chek" className="find-document__left-btn-icon" />
                                <p className='find-document__left-btn-text'>100% безопасность</p>
                            </div>
                        </div>
                    </div>
                    <div className="find-document__left-down">
                        <div className="find-document__left-situation">
                            <div className="find-document__left-wrapper-img">
                                <img src='/icons/warning.svg' alt='warning' className="find-document__left-icon" />
                            </div>
                            <div className="find-document__left-wrapper">
                                <h2 className='find-document__left-label'>Знакомая ситуация?</h2>
                                <p className="find-document__left-description">
                                    Ключевой сотрудник увольняется → знания уходят с ним → проекты встают
                                </p>
                            </div>
                        </div>

                        <div className="find-document__left-boxes">
                            <div className="find-document__left-box">
                                <div className="find-document__left-box-percent">0%</div>
                                <p className="find-document__left-box-text">
                                    затрат на подготовку проектной документации
                                </p>
                            </div>
                            <div className="find-document__left-box">
                                <div className="find-document__left-box-percent">1%</div>
                                <p className="find-document__left-box-text">
                                    ошибок при выполнении операционных задач
                                </p>
                            </div>
                            <div className="find-document__left-box">
                                <div className="find-document__left-box-percent find-document__left-box-percent-green">60%</div>
                                <p className="find-document__left-box-text">
                                    длины производительного цикла
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="find-document__right">
                    <div className="find-document__right-box">
                        <h2 className="find-document__right-text">
                            ускоряем поиск = <br />
                            повышаем эффективность
                        </h2>
                        <div className="find-document__right-speed-badge find-document__right-speed-badge-up">
                            <img src='/icons/lightning-colored.png' alt='lightning' className="find-document__right-icon" />
                            <div className="find-document__right-benefit">
                                <span>2 сек</span> вместо 2 часов
                            </div>
                        </div>

                        <img className='find-document__right-img' src="img/real-time.svg" alt="real-time" />

                        <div className="find-document__right-speed-badge find-document__right-speed-badge-down">
                            <img src='/icons/lock.png' alt='lock' className="find-document__right-icon" />
                            <div className="find-document__right-benefit">
                                <span>On-premise</span> установка
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FindDocument;