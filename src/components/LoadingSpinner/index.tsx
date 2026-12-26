import React from "react";
import RingLoader from "react-spinners/RingLoader";
import styles from './styles.module.scss'
interface LoadingSpinnerProps {
    style?: {[key: string]: string}
}

const LoadingSpinner = ({style}: LoadingSpinnerProps): React.ReactElement => {
    return (
        <div className={styles.mainWrapper} style={{...style}}>
            <RingLoader color="var(--ifm-color-primary)"/>
        </div>
    )
}

export default LoadingSpinner;
