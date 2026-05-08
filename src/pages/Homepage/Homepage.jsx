import "./homepage.scss"
import Banner from "../../components/Banner/Banner"
import Row from "../../components/Row/Row"
import Credits from "../../components/Credits/Credits";
import { useRetrieveData } from "../../hooks/useRetrieveData";
import { motion } from "framer-motion";
import { defaultPageFadeInVariants } from "../../motionUtils";

const Homepage = () => {
    const rows = useRetrieveData('movies');

    return (
        <motion.div
            className="Homepage"
            variants={defaultPageFadeInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >

            <h1>
                EU SOU NATASHA, E ISSO É SOMENTE UM TESTE PARA AULA DE GIT E GITHUB
            </h1>

            <Banner />

            {rows && rows.map(props => (
                <Row key={props.id} {...props} />
            ))}

            <Credits />

        </motion.div>
    )
}

export default Homepage