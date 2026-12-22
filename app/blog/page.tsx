import { ScrollWord } from '@/components/ScrollWord'
import { getBlogPosts } from './utils'
import BlogList from '@/components/post'

export const metadata = {
  title: 'Welcome on my personal Blog',
  description: 'Read my blog.',
}

export default function Page() {
  
  const allBlogs = getBlogPosts()
  return (
    <section>
      <ScrollWord as='h1' className='relative left-1/2 mb-6 w-screen -translate-x-1/2'>My blog</ScrollWord>
      <BlogList posts={allBlogs} />
    </section>
  )
}