import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import { events } from '@/lib/constants'



const Home = () => {
  return (
    <section>
      <h1 className='text-center'>The Hub for Every Dev  <br/> An Event you can't Miss.. Try in out!</h1>
      <p className='mt-10 text-center'>Hackathon, Meetups, Conferences and Celebrity Talks, All in One Place!</p>
      <ExploreBtn/>
      <div className="ml-20 space-y-7">
        <h3>Feactured Events</h3>
        <ul className='events'>
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event}/>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Home