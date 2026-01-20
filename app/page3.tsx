import {View, Text, Button, } from "react-native";
import {Link, useRouter} from "expo-router";
import {parseMaybeAssign} from "sucrase/dist/types/parser/traverser/expression";

export default function Page2() {

    const router = useRouter();

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                rowGap: 10,
            }}
        >

            <Link href={'/'} style={{
                backgroundColor: "blue",
                padding: 10,
                borderRadius: 5,
                color: "white",
            }}>
                Go to Home Without params
            </Link>

           <Button
                title="Go to Home with params"
                color="red"
                onPress={() =>{
                    //pass current time as params
                    const currentTime = new Date().toTimeString()
                    router.replace(`/?from=page3&time=${currentTime}`);
                }}
            />




        </View>
    );
}
