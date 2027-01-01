import { Link } from "react-router-dom";
import AppImages from "../Assets";

const ReduxConfiguration = () => {
    return (
        <div id="redux-configuration" className="alert alert-primary">
            <h6>How to configure the React Redux:</h6>
            <ul>
                <li>
                    Step 1: Firstly we need to create the store where we configure the entry point of common redux store
                    <p>
                        <img src={AppImages.ReduxStoreImg} alt={AppImages.ReduxStoreImg} className="img-fluid" />
                    </p>
                </li>

                <li>
                    Step 2: Next step would be - Go to the index.js file and wrap the react app by using provider and append the store attribute. you need to import the store from where you have created. <br/>
                    here is the syntax:
                    <pre className='aleet alert-warning'>
                        <code>import { "Provider" } from "react-redux";</code>
                    </pre>
                    
                    <pre className='aleet alert-warning'>
                        <code>import { "store" } from "./redux/store";</code>
                    </pre>
                    
                    <p>
                        <img src={AppImages.ReduxProviderSteps} alt={AppImages.ReduxProviderSteps} className='img-fluid'/>
                    </p>
                </li>
                
                <li>
                    Step 3: Create the feature slice, This is the actual file where you need to create feature and logic about your common States which you wanted to spread all over the application.
                </li>
                
                <li>
                    Step 4: Register the  feature with store.js file., This file needs all the features slice registration at one place. Because a store can have a multiple features based on your project requirement.
                </li>
                
                <li>
                    Step 5: Later you can use the <b>useSelector()</b> hook and you can use this hook in any component Because we already wrapped the whole React app by using Provider with store. It means your common states are present in all components.
                    This hook is helping us to getting the latest state from the store.
                </li>
                <li>
                    Step 6: And if you wanted to update the state then you need to use the <b>useDispatch()</b> hook and pass the action to the reducer, and finally reducer will take your action with payload and perform the opertion based on your request.
                </li>
            </ul>

            <h6>
                Best tutorial for Setup: <Link to="https://redux.js.org/tutorials/quick-start" target="_blank">https://redux.js.org/tutorials/quick-start</Link> 
            </h6>
        </div>
    )
}

export default ReduxConfiguration;