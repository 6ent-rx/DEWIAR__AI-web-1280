import '../weHelped/weHelped.scss'
import '../weHelped/weHelped-mobile.scss'

function WeHelped() {
    return (
        <div className="we-helped">
            <h1 className='we-helped__title'>Кому мы помогаем</h1>
            <h2 className='we-helped__subtitle'>
                <span className='we-helped__subtitle-colored-text'>Средние и крупные компании (200+ сотрудников)</span><span className='we-helped__subtitle-colored-comma'>,</span> где решения зависят от внутренних документов и экспертизы сотрудников.
            </h2>
            <div className="we-helped__boxes">
                <div className="we-helped__box">
                    <img src="/icons/lawyer.svg" alt="" className="we-helped__icon" />
                    <div className="we-helped__text-up">Юридические фирмы</div>
                    <div className="we-helped__text-down">договоры, судебная практика </div>
                </div>
                <div className="we-helped__box">
                    <img src="/icons/production.svg" alt="" className="we-helped__icon" />
                    <div className="we-helped__text-up">Производство</div>
                    <div className="we-helped__text-down">чертежи, ТУ, стандарты</div>
                </div>
                <div className="we-helped__box">
                    <img src="/icons/construction.svg" alt="" className="we-helped__icon" />
                    <div className="we-helped__text-up">Строительство</div>
                    <div className="we-helped__text-down">проекты, сметы, нормы</div>
                </div>
                <div className="we-helped__box">
                    <img src="/icons/medicine.svg" alt="" className="we-helped__icon" />
                    <div className="we-helped__text-up">Медицина</div>
                    <div className="we-helped__text-down">протоколы, исследования</div>
                </div>
            </div>
        </div>
    )
}

export default WeHelped;