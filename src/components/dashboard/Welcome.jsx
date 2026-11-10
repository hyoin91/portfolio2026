import styled from "styled-components";
import Text from "../ui/Text";



function Welcome(){

    return(
         <WelcomeText forwardedAs="h1" size="display">
            Welcome to HYO's Dashboard
        </WelcomeText>
    );

}

export default Welcome;


//---------------------styled----------------//
const WelcomeText=styled(Text)`
    margin-bottom:var(--spacing-5);
`;