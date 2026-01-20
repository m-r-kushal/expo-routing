import {View, Text, Button} from "react-native";
import { useRouter} from "expo-router";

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

            <Button title="Go to Page 3" onPress={()=>{
                router.replace('/page3')
            }} />

        </View>
    );
}
