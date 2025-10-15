const PlansSkeleton = () => {
  return (
    <div className='shadow-manage-shadow border border-border text-center p-10 rounded-3xl animate-pulse'>
      <div className='h-6 bg-gray-200 rounded mb-3'></div>
      <div className='h-16 bg-gray-200 rounded mb-3'></div>
      <div className='h-4 bg-gray-200 rounded mb-6'></div>
      <div className='h-12 bg-gray-200 rounded mb-6'></div>
      <div className='space-y-3'>
        <div className='h-4 bg-gray-200 rounded'></div>
        <div className='h-4 bg-gray-200 rounded'></div>
        <div className='h-4 bg-gray-200 rounded'></div>
        <div className='h-4 bg-gray-200 rounded'></div>
        <div className='h-4 bg-gray-200 rounded'></div>
      </div>
    </div>
  )
}

export default PlansSkeleton