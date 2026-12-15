import React from 'react';
import './About.css';
import Image from '../../assets/avatar-2.svg';
import AboutBox from './AboutBox';





const About = () => {
    const downloadResume = () => {
        window.open('/Resume.pdf', '_blank');
    };


    return (
        <section className="about container section" id="about">
            <h2 className="section__title">About Me </h2>

            <div className="about__container grid">
                <img src={Image} alt="" className='about__img' />

                <div className="about__data grid">
                    <div className="about__info">
                        <p className="about__description">
                            Hello! I'm Roshan, a Cloud Engineer with 1-2 years of experience working with AWS infrastructure, cloud operations, system monitoring, and Python automation. I also have hands-on experience with React.js, JavaScript, HTML, and CSS, enabling me to build responsive and dynamic web applications. I'm passionate about cloud technologies, automation, application performance, and creating reliable, scalable solutions. I enjoy learning new technologies and solving real-world technical challenges across cloud infrastructure and frontend development.
                        </p>
                        <ul className="about__list">
                            <li>JavaScript (ES6+)</li>
                            <li>React.js</li>
                            <li>Node.js</li>

                        </ul>
                        <button className="btn" onClick={downloadResume}>Donwload CV</button>

                    </div>

                    {<div className="about__skills grid">
                        <div className="skills__data">
                            <div className="skills__titles">
                                <h3 className="skills__name">Development</h3>
                                <span className="skills__number">90%</span>
                            </div>

                            <div className="skills__bar">
                                <span className="skills__percentage development">

                                </span>
                            </div>
                        </div>

                        <div className="skills__data">
                            <div className="skills__titles">
                                <h3 className="skills__name">UI/UX Design</h3>
                                <span className="skills__number">80%</span>
                            </div>

                            <div className="skills__bar">
                                <span className="skills__percentage ui__design">

                                </span>
                            </div>
                        </div>

                        <div className="skills__data">
                            <div className="skills__titles">
                                <h3 className="skills__name">Photography</h3>
                                <span className="skills__number">60%</span>
                            </div>

                            <div className="skills__bar">
                                <span className="skills__percentage photography">

                                </span>

                            </div>
                        </div>
                    </div>}
                </div>
            </div>

            <AboutBox />
        </section>
    )
}

export default About