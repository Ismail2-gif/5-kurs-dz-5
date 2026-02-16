import axios from "axios"
import { useEffect, useState } from "react"
import "./style.css"

const PostsApp = () => {
    const [state, setState] = useState({
        posts: [],
        title: "",
        body: "",
        loading: false,
        error: ""
    })

    const fetchPosts = async () => {
        try {
            setState(prev => ({ ...prev, loading: true }))

            const res = await axios.get("https://dummyjson.com/posts")

            setState(prev => ({
                ...prev,
                posts: res.data.posts
            }))
        } catch (err) {
            console.error(err)
        } finally {
            setState(prev => ({ ...prev, loading: false }))
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    const deletePost = (id) => {
        setState(prev => ({
            ...prev,
            posts: prev.posts.filter(post => post.id !== id)
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!state.title.trim() || !state.body.trim()) {
            setState(prev => ({
                ...prev,
                error: "Все поля обязательны"
            }))
            return
        }

        try {
            setState(prev => ({
                ...prev,
                loading: true,
                error: ""
            }))

            const res = await axios.post(
                "https://dummyjson.com/posts/add",
                {
                    title: state.title,
                    body: state.body,
                    userId: 1
                }
            )

            setState(prev => ({
                ...prev,
                posts: [res.data, ...prev.posts],
                title: "",
                body: ""
            }))

            alert("Пост успешно создан!")
        } catch (err) {
            console.error(err)
        } finally {
            setState(prev => ({
                ...prev,
                loading: false
            }))
        }
    }

    return (
        <div className="app">
            <h2>Список постов</h2>

            {state.loading && <p>Loading...</p>}

            <form onSubmit={handleSubmit} className="form">
                <input
                    type="text"
                    placeholder="Заголовок"
                    value={state.title}
                    onChange={(e) =>
                        setState(prev => ({ ...prev, title: e.target.value }))
                    }
                />

                <input
                    type="text"
                    placeholder="Текст поста"
                    value={state.body}
                    onChange={(e) =>
                        setState(prev => ({ ...prev, body: e.target.value }))
                    }
                />

                {state.error && <p className="error">{state.error}</p>}

                <button type="submit" disabled={state.loading}>
                    {state.loading ? "Отправка..." : "Добавить пост"}
                </button>
            </form>

            {state.posts.map(post => (
                <div key={post.id} className="post">
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <button onClick={() => deletePost(post.id)}>
                        Удалить
                    </button>
                </div>
            ))}
        </div>
    )
}

export default PostsApp