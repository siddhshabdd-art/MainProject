import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config"
import { PostForm } from '../components'
import { useParams, useNavigate } from 'react-router-dom'
import Container from '../components/container/Container'
function EditPost() {
    const [posts, setPosts] = useState(null);
    const slug = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug.id).then((post) => {
                if (post) {
                    setPosts(post)
                }

            })
        }
        else {
            navigate('/')
        }
    }, [slug, navigate])

    return (
        posts ? (
            <div className='w-full py-8'>EditPost
                <Container>
                    <PostForm post={posts} />
                </Container>
            </div>
        ) : null

    )
}

export default EditPost