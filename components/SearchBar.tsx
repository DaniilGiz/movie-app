import React from "react";
import {Image, Text, TextInput, TouchableOpacity, View} from "react-native";
import {icons} from "@/constants/icons";

interface SearchBarProps {
    placeholder?: string;
    onPress?: () => void;
    value?: string;
    onChangeText?: (value: string) => void;
}

const SearchBar = ({ onPress, placeholder = "Search", value, onChangeText }: SearchBarProps) => {
    return (
        <View className="flex-row items-center bg-ratingBox rounded-full px-5 py-4">
            <Image source={icons.search} className="size-5" resizeMode="contain" tintColor="#ab8bff" />
            {onPress ? (
                <TouchableOpacity onPress={onPress} className="flex-1 ml-1 ">
                    <Text className="text-[#a8b5db]">{placeholder}</Text>
                </TouchableOpacity>
                ) : (
                <TextInput
                    // onPress={onPress}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    placeholderTextColor="#a8b5db"
                    className="flex-1 ml-2 text-white"
                />
            )}

        </View>
    );
};

export default SearchBar;