import React, { useMemo, useState } from "react";
import { SafeAreaView, StatusBar, View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity } from "react-native";

const GREEN = "#087A55";
const categories = [
  { id: "all", label: "All", icon: "✦" },
  { id: "Electronics", label: "Electronics", icon: "📱" },
  { id: "Fashion", label: "Fashion", icon: "👗" },
  { id: "Home", label: "Home", icon: "🛋️" },
  { id: "Vehicles", label: "Vehicles", icon: "🚗" },
  { id: "Beauty", label: "Beauty", icon: "✨" },
  { id: "Sports", label: "Sports", icon: "⚽" }
];
const products = [
  { id: "1", title: "Samsung Galaxy smartphone", category: "Electronics", price: 450000, location: "Kampala", emoji: "📱", tag: "Popular" },
  { id: "2", title: "Everyday sneakers", category: "Fashion", price: 85000, location: "Wakiso", emoji: "👟", tag: "Good deal" },
  { id: "3", title: "Modern wristwatch", category: "Fashion", price: 120000, location: "Entebbe", emoji: "⌚", tag: "New" },
  { id: "4", title: "Wireless headphones", category: "Electronics", price: 65000, location: "Kampala", emoji: "🎧", tag: "Popular" },
  { id: "5", title: "Living room chair", category: "Home", price: 280000, location: "Mukono", emoji: "🪑", tag: "New" },
  { id: "6", title: "Football training ball", category: "Sports", price: 45000, location: "Jinja", emoji: "⚽", tag: "Good deal" }
];
const money = (amount: number) => "UGX " + amount.toLocaleString("en-UG");

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("Home");
  const filtered = useMemo(() => products.filter(p =>
    (activeCategory === "all" || p.category === activeCategory) &&
    (p.title.toLowerCase().includes(query.toLowerCase()) || p.location.toLowerCase().includes(query.toLowerCase()))
  ), [activeCategory, query]);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={s.top}>
        <View><Text style={s.logo}>ZURI<Text style={{color: GREEN}}>.</Text></Text><Text style={s.country}>UGANDA  🇺🇬</Text></View>
        <TouchableOpacity style={s.avatar} onPress={() => setActiveTab("Account")}><Text style={s.avatarText}>◎</Text></TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
        <Text style={s.eyebrow}>A BETTER WAY TO BUY & SELL</Text>
        <Text style={s.headline}>Find what you love.</Text>
        <Text style={s.sub}>Discover great finds from sellers across Uganda.</Text>
        <View style={s.search}>
          <Text style={s.searchIcon}>⌕</Text>
          <TextInput value={query} onChangeText={setQuery} placeholder="Search products or locations" placeholderTextColor="#89928D" style={s.searchInput}/>
          {!!query && <TouchableOpacity onPress={() => setQuery("")}><Text style={s.clear}>×</Text></TouchableOpacity>}
        </View>
        <View style={s.section}><Text style={s.sectionTitle}>Browse categories</Text><Text style={s.hint}>Explore</Text></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catRow}>
          {categories.map(c => <TouchableOpacity key={c.id} onPress={() => setActiveCategory(c.id)} style={[s.cat, activeCategory === c.id && s.catOn]}>
            <Text style={s.catIcon}>{c.icon}</Text><Text style={[s.catLabel, activeCategory === c.id && s.catLabelOn]}>{c.label}</Text>
          </TouchableOpacity>)}
        </ScrollView>
        <View style={s.hero}>
          <View style={{flex: 1}}>
            <Text style={s.heroKicker}>WELCOME TO ZURI</Text>
            <Text style={s.heroTitle}>Your marketplace.{"\n"}Your way.</Text>
            <Text style={s.heroCopy}>Buy and sell with confidence, right here in Uganda.</Text>
            <TouchableOpacity style={s.heroBtn} onPress={() => setActiveTab("Sell")}><Text style={s.heroBtnText}>Start selling  →</Text></TouchableOpacity>
          </View>
          <Text style={s.heroArt}>🛍️</Text>
        </View>
        <View style={s.section}>
          <View><Text style={s.sectionTitle}>{query ? "Search results" : "Popular finds"}</Text><Text style={s.count}>{filtered.length} items to explore</Text></View>
          <Text style={s.hint}>UGX prices</Text>
        </View>
        <View style={s.grid}>
          {filtered.map(p => <TouchableOpacity key={p.id} style={s.card} activeOpacity={0.85}>
            <View style={s.visual}>
              <View style={s.tag}><Text style={s.tagText}>{p.tag}</Text></View>
              <Text style={s.emoji}>{p.emoji}</Text>
              <Text style={s.heart}>♡</Text>
            </View>
            <Text numberOfLines={1} style={s.productTitle}>{p.title}</Text>
            <Text style={s.price}>{money(p.price)}</Text>
            <Text style={s.place}>⌖  {p.location}</Text>
          </TouchableOpacity>)}
        </View>
        {filtered.length === 0 && <View style={s.empty}><Text style={s.emptyTitle}>No matching items</Text><Text style={s.sub}>Try another search or category.</Text></View>}
        <Text style={s.note}>Preview catalogue · Sample listings only</Text>
      </ScrollView>
      <View style={s.nav}>
        {([["Home","⌂"],["Saved","♡"],["Sell","+"],["Orders","▤"],["Account","○"]] as const).map(([label, icon]) =>
          <TouchableOpacity key={label} style={s.navItem} onPress={() => setActiveTab(label)}>
            <Text style={[s.navIcon, activeTab === label && s.navOn]}>{icon}</Text>
            <Text style={[s.navLabel, activeTab === label && s.navOn]}>{label}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#FFF"},
  top:{paddingHorizontal:22,paddingTop:12,paddingBottom:14,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  logo:{fontSize:29,fontWeight:"900",letterSpacing:2.5,color:"#151A17"},
  country:{fontSize:10,letterSpacing:1.7,color:"#758078",marginTop:1,fontWeight:"700"},
  avatar:{height:42,width:42,borderRadius:21,backgroundColor:"#F0F5F1",alignItems:"center",justifyContent:"center"},
  avatarText:{color:GREEN,fontSize:25},
  content:{paddingHorizontal:20,paddingBottom:24},
  eyebrow:{marginTop:14,color:GREEN,fontSize:10,fontWeight:"800",letterSpacing:2},
  headline:{marginTop:8,color:"#17201A",fontSize:31,fontWeight:"800",letterSpacing:-0.8},
  sub:{color:"#77817A",fontSize:13,marginTop:6,lineHeight:19},
  search:{height:52,marginTop:22,borderRadius:13,backgroundColor:"#F4F6F4",paddingHorizontal:14,flexDirection:"row",alignItems:"center"},
  searchIcon:{color:GREEN,fontSize:25,marginRight:9},
  searchInput:{flex:1,color:"#202820",fontSize:13},
  clear:{color:"#6D786F",fontSize:23,paddingHorizontal:5},
  section:{marginTop:27,marginBottom:13,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  sectionTitle:{color:"#1A211C",fontSize:17,fontWeight:"800"},
  hint:{color:GREEN,fontSize:11,fontWeight:"700"},
  catRow:{paddingBottom:2,gap:9},
  cat:{minWidth:78,height:83,borderRadius:13,backgroundColor:"#F5F7F5",alignItems:"center",justifyContent:"center",paddingHorizontal:10},
  catOn:{backgroundColor:"#E5F2EB",borderWidth:1,borderColor:"#B8DCC9"},
  catIcon:{fontSize:22},
  catLabel:{marginTop:7,fontSize:10,color:"#68736B",fontWeight:"600"},
  catLabelOn:{color:GREEN,fontWeight:"800"},
  hero:{marginTop:22,borderRadius:18,backgroundColor:"#075B43",padding:19,minHeight:185,flexDirection:"row",overflow:"hidden"},
  heroKicker:{color:"#B8E3D0",fontSize:9,fontWeight:"800",letterSpacing:1.8},
  heroTitle:{marginTop:9,color:"#FFF",fontSize:24,lineHeight:29,fontWeight:"800"},
  heroCopy:{marginTop:7,color:"#D4E9DE",fontSize:11,lineHeight:16,maxWidth:205},
  heroBtn:{marginTop:13,backgroundColor:"#FFF",alignSelf:"flex-start",borderRadius:8,paddingVertical:9,paddingHorizontal:13},
  heroBtnText:{color:"#075B43",fontWeight:"800",fontSize:10},
  heroArt:{fontSize:61,alignSelf:"center",marginLeft:-3},
  count:{marginTop:3,color:"#89928B",fontSize:10},
  grid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},
  card:{width:"48.2%",marginBottom:14,borderWidth:1,borderColor:"#E9EDE9",borderRadius:13,padding:8},
  visual:{height:119,borderRadius:9,backgroundColor:"#F4F6F4",alignItems:"center",justifyContent:"center"},
  emoji:{fontSize:48},
  tag:{position:"absolute",left:7,top:7,backgroundColor:"#E4F1E9",borderRadius:5,paddingHorizontal:6,paddingVertical:4},
  tagText:{color:GREEN,fontSize:8,fontWeight:"800"},
  heart:{position:"absolute",right:7,top:5,color:"#647169",fontSize:21},
  productTitle:{marginTop:9,color:"#252D27",fontSize:11,fontWeight:"700"},
  price:{marginTop:5,color:GREEN,fontSize:12,fontWeight:"900"},
  place:{marginTop:5,color:"#8A938C",fontSize:9},
  empty:{alignItems:"center",paddingVertical:35},
  emptyTitle:{color:"#263029",fontSize:15,fontWeight:"800"},
  note:{textAlign:"center",color:"#A0A8A2",fontSize:9,marginTop:8},
  nav:{height:64,borderTopWidth:1,borderTopColor:"#EDF0ED",backgroundColor:"#FFF",flexDirection:"row",justifyContent:"space-around",alignItems:"center"},
  navItem:{alignItems:"center",justifyContent:"center",minWidth:48},
  navIcon:{fontSize:21,color:"#8A948D"},
  navLabel:{marginTop:2,fontSize:9,color:"#8A948D",fontWeight:"600"},
  navOn:{color:GREEN,fontWeight:"900"}
});