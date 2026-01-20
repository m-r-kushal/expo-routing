import {Button, Text, View} from "react-native";
import {Link, useLocalSearchParams} from "expo-router";
import {type} from "node:os";

export default function Index() {

    const params = useLocalSearchParams();


    return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
          rowGap: 20,
      }}
    >


      {params.from &&
          <View>
          <Text style={{ fontSize: 20, marginBottom: 20 }}> Param 1: {params.from} </Text>
          <Text style={{ fontSize: 20, marginBottom: 20 }}> Param 2: {params.time} </Text>
          </View>
      }



      <Link
          style={{
              backgroundColor: "blue",
              padding: 10,
              borderRadius: 5,
              color: "white",

          }}
          href="/page2" > Go to Page 2</Link>
    </View>
  );
}
