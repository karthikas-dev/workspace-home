'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { CourseType } from '@/app/types/course'
import CourseSkeleton from '../../Skeleton/Course'

const Courses = () => {
  const [course, setCourse] = useState<CourseType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setCourse(data.CourseData)
      } catch (error) {
        console.error('Error fetching service:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 2,
    arrows: false,
    autoplay: true,
    speed: 500,
    cssEase: 'linear',
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
    ],
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const halfStars = rating % 1 >= 0.5 ? 1 : 0
    const emptyStars = 5 - fullStars - halfStars

    return (
      <div>
        {Array(fullStars).fill(
          <Icon
            icon='tabler:star-filled'
            className='text-yellow-500 text-xl inline-block'
          />
        )}
        {halfStars > 0 && (
          <Icon
            icon='tabler:star-half-filled'
            className='text-yellow-500 text-xl inline-block'
          />
        )}
        {Array(emptyStars).fill(
          <Icon
            icon='tabler:star-filled'
            className='text-gray-400 text-xl inline-block'
          />
        )}
      </div>
    )
  }

  return (
    <section id='courses' className='scroll-mt-12 py-20 bg-gradient-to-br from-gray-50 to-gray-100'>
      <div className='container'>
        <div className='sm:flex justify-between items-center mb-10'>
          <h2 className='text-midnight_text mb-5 sm:mb-0 capitalize'>
            Popular Services
          </h2>
          <Link
            href={'/'}
            className='text-primary text-lg font-medium hover:underline duration-500'>
            Browse All Services&nbsp;&gt;
          </Link>
        </div>
        <Slider {...settings}>
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <CourseSkeleton key={i} />
              ))
            : course.map((items, i) => (
                <div key={i}>
                  <div className='bg-white m-3 px-3 pt-3 pb-12 shadow-lg rounded-2xl h-full border border-black/10 capitalize hover:shadow-xl transition-shadow duration-300'>
                    <div className='relative rounded-3xl'>
                      <div className='rounded-2xl'>
                        <Image
                          src={items.imgSrc}
                          alt='course-image'
                          width={389}
                          height={262}
                          className='w-full rounded-2xl'
                        />
                      </div>
                      {items.tag && (
                        <div className='absolute right-5 -bottom-3 bg-secondary rounded-full p-4'>
                          <p className='text-white uppercase text-center text-sm font-medium'>
                            {items.tag}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className='px-3 pt-6'>
                      <Link href='#'>
                        <h6 className='text-black max-w-75% inline-block hover:text-primary'>
                          {items.heading}
                        </h6>
                      </Link>
                      {items.subtitle && (
                        <p className='text-base font-normal pt-2 text-black/75'>
                          {items.subtitle}
                        </p>
                      )}
                      {items.name && (
                        <p className='text-sm font-medium pt-4 text-black/60'>
                          {items.name}
                        </p>
                      )}
                      <div className='flex justify-between items-center py-6 border-b'>
                        {items.rating > 0 ? (
                          <div className='flex items-center gap-4'>
                            <p className='text-red-700 text-2xl font-medium'>
                              {items.rating.toFixed(1)}
                            </p>
                            <div className='flex'>
                              {renderStars(items.rating)} {/* Dynamic stars */}
                            </div>
                          </div>
                        ) : (
                          <div></div>
                        )}
                        {items.ctaText && (
                          <p className='text-3xl font-medium'>{items.ctaText}</p>
                        )}
                      </div>
                      {(items.detail1 || items.detail2) && (
                        <div className='flex justify-between pt-6'>
                          {items.detail1 && (
                            <div className='flex gap-4'>
                              <p className='text-base font-medium text-black/75'>
                                {items.detail1}
                              </p>
                            </div>
                          )}
                          {items.detail2 && (
                            <div className='flex gap-4'>
                              <p className='text-base font-medium text-black/75'>
                                {items.detail2}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
        </Slider>
      </div>
    </section>
  )
}

export default Courses
