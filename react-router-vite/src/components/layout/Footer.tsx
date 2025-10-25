import { Link } from 'react-router-dom'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '~/components/ui/card'

function Footer() {
  return (
    <footer className='text-muted-foreground container border-t py-4 text-center text-xs'>
      <div className='mx-auto mb-6 px-4 sm:mb-8 sm:px-0'>
        <Card className='bg-gradient-primary text-primary-foreground'>
          <CardHeader className='p-4 text-center sm:p-6'>
            <CardTitle className='mb-2 text-2xl sm:text-3xl'>
              Ready to Explore?
            </CardTitle>
            <CardDescription className='text-primary-foreground/80 text-base sm:text-lg'>
              Navigate through the different pages to see all the features in
              action.
            </CardDescription>
          </CardHeader>
          <CardContent className='p-4 pt-0 text-center sm:p-6'>
            <div className='flex flex-wrap justify-center gap-3 sm:gap-4'>
              <Link to='/team'>
                <Button
                  variant='secondary'
                  size='lg'
                  className='text-sm sm:text-base'
                >
                  Meet the Team
                </Button>
              </Link>
              <Link to='/settings'>
                <Button
                  variant='outline'
                  size='lg'
                  className='border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent text-sm sm:text-base'
                >
                  View Settings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </footer>
  )
}

export default Footer
