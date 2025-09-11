import { createPost, fetchPosts } from "../api/post";
import MainLayout from "../components/layouts/MainLayout";
import BaseButton from "../components/UI/BaseButton";
import { useKeycloak } from "@react-keycloak/web";
import PostList from "../components/business/posts/PostsList";
import { IPost, MediaType } from "../utils/types";

const FeedPage = () => {
  const { keycloak } = useKeycloak();

  const posts: IPost[] = [
    {
      id: '1',
      content: 'This is the first post',
      owner: { 
        id: 'user1', 
        firstName: 'John', 
        lastName: 'Doe', 
        username: 'johndoe', 
        photoUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D', 
        isPrivate: false, 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString(), 
        email: 'johndoe@example.com', 
        bio: 'Software Developer', 
        website: 'https://johndoe.com', 
        location: 'New York, USA', 
        birthDate: '1990-01-01' 
      },
      placement: { 
        id: 'user1', 
        firstName: 'John', 
        lastName: 'Doe', 
        username: 'johndoe', 
        photoUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D', 
        isPrivate: false, 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString(), 
        email: 'johndoe@example.com', 
        bio: 'Software Developer', 
        website: 'https://johndoe.com', 
        location: 'New York, USA', 
        birthDate: '1990-01-01' 
      },
      createdAt: '2023-10-01T12:00:00Z',
      updatedAt: '2023-10-01T12:00:00Z',
      media: [{ id: 'media1', type: MediaType.IMAGE, uri: 'https://images.unsplash.com/photo-1710609942195-b9dab8f48fc6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D' }],
      description: 'A brief description of the first post',
    },
    {
      id: '2',
      content: 'This is the second post',
      owner: { 
        id: 'user1', 
        firstName: 'John', 
        lastName: 'Doe', 
        username: 'johndoe', 
        photoUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D', 
        isPrivate: false, 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString(), 
        email: 'johndoe@example.com', 
        bio: 'Software Developer', 
        website: 'https://johndoe.com', 
        location: 'New York, USA', 
        birthDate: '1990-01-01' 
      },
      placement: { 
        id: 'user1', 
        firstName: 'John', 
        lastName: 'Doe', 
        username: 'johndoe', 
        photoUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D', 
        isPrivate: false, 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString(), 
        email: 'johndoe@example.com', 
        bio: 'Software Developer', 
        website: 'https://johndoe.com', 
        location: 'New York, USA', 
        birthDate: '1990-01-01' 
      },
      createdAt: '2023-10-01T12:00:00Z',
      updatedAt: '2023-10-01T12:00:00Z',
      media: [{ id: 'media2', type: MediaType.IMAGE, uri: 'https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg' }],
      description: 'A brief description of the second post',
    },
  ];

  const handleCreatePost = async () => {
    // Example post data
    const postData = { id: 'example-id' };
    try {
      const newPost = await createPost(postData);
      console.log('Post created:', newPost);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleFetchPosts = async () => {
    try {
      const posts = await fetchPosts();
      console.log('Fetched posts:', posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  return (
    <MainLayout>
      <BaseButton mode="success" onClick={handleCreatePost}>Create Post</BaseButton>
      <BaseButton mode="primary" onClick={handleFetchPosts}>Fetch Posts</BaseButton>
      <BaseButton mode="error" onClick={() => keycloak.register()}>Register</BaseButton>

      <PostList posts={posts} onGetPosts={() => {}} />
    </MainLayout>
  );
};

export default FeedPage;
