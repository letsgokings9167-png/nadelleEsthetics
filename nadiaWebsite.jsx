import React from 'react'
import styles from './nadiaWebsite/nadiaWebsite.module.css'

export default function nadiaWebsite() {
    return (
        <div className={styles.bigDiv}>
            <h1>Nadelle Esthetics</h1>
            <p>Licensed Esthetician</p>
            <p>Roseville, CAlifornia</p>
            <p>Corrective & Customized Skincare</p>
            <p>Helping you acheive healthy, radiant skin through advanced treatments tailored specifically to you.</p>
            <p>Each service is designed for visible, long-lasting results.</p>
            <div className={styles.btnPortion}>
                <button>Book Now</button>
            </div>
        </div>
    )
}
