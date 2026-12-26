import React from "react";
import Layout from "@theme/Layout";
import HomeContainer from "../components/HomeContainer";
import AuthorInfo from "../components/AuthorInfo";
import HomeFooterRender from "../components/HomeFooterRender";
import DogContainer from "../components/DogContainer/DogContainer";

export default function Home() {
  return (
    <Layout
      title="Developer notes and open source projects"
      description="Explore Wuchuheng’s notes on web development, Linux, and deployment, along with open source projects and developer tools."
    >
      <HomeContainer>
        <AuthorInfo />
        <DogContainer />
      </HomeContainer>
      <HomeFooterRender />
    </Layout>
  );
}
