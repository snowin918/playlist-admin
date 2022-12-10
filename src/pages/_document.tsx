import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from 'next/document';
import Script from 'next/script';

class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext
  ): Promise<DocumentInitialProps> {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render(): React.ReactElement {
    return (
      <Html lang='en' className='light'>
        <Head>
          <meta name='msapplication-TileColor' content='#22a9fd' />
          <meta name='theme-color' content='#22a9fd' />

          <meta
            name='description'
            content='RangeTrainer.app - The best way to improve your poker game!'
          />

          <meta property='og:url' content='https://rangetrainerpro.com' />
          <meta property='og:type' content='website' />
          <meta
            property='og:title'
            content='RangeTrainer.app - The best way to improve your poker game!'
          />
          <meta
            property='og:description'
            content='RangeTrainer.app - The best way to improve your poker game!'
          />
          <meta
            property='og:image'
            content='https://rangetrainer.app/static/images/mockup.png'
          />

          <meta name='twitter:card' content='summary_large_image' />
          <meta
            name='twitter:title'
            content='RangeTrainer.app - The best way to improve your poker game!'
          />
          <meta
            name='twitter:description'
            content='RangeTrainer.app - The best way to improve your poker game!'
          />
          <meta
            name='twitter:image'
            content='https://rangetrainer.app/static/images/mockup.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='57x57'
            href='/static/favicon/apple-icon-57x57.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='60x60'
            href='/static/favicon/apple-icon-60x60.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='72x72'
            href='/static/favicon/apple-icon-72x72.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='76x76'
            href='/static/favicon/apple-icon-76x76.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='114x114'
            href='/static/favicon/apple-icon-114x114.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='120x120'
            href='/static/favicon/apple-icon-120x120.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='144x144'
            href='/static/favicon/apple-icon-144x144.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='152x152'
            href='/static/favicon/apple-icon-152x152.png'
          />
          <link
            rel='apple-touch-icon'
            sizes='180x180'
            href='/static/favicon/apple-icon-180x180.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='192x192'
            href='/static/favicon/android-icon-192x192.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='32x32'
            href='/static/favicon/favicon-32x32.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='96x96'
            href='/static/favicon/favicon-96x96.png'
          />
          <link
            rel='icon'
            type='image/png'
            sizes='16x16'
            href='/static/favicon/favicon-16x16.png'
          />
          <link rel='manifest' href='/static/favicon/manifest.json' />

          <meta
            name='msapplication-TileImage'
            content='/static/favicon/ms-icon-144x144.png'
          />
          {/* <Script src='https://js.stripe.com/v3/' /> */}
          <Script
            dangerouslySetInnerHTML={{
              __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '795300655033749');
            fbq('track', 'PageView');
            `,
            }}
          ></Script>
          <script
            async
            src='https://www.googletagmanager.com/gtag/js?id=UA-248518013-2'
          ></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', 'UA-248518013-2');
            `,
            }}
          ></script>
          <meta name='msapplication-TileColor' content='#22a9fd' />
          <meta name='theme-color' content='#22a9fd' />
          <link
            rel='stylesheet'
            href='https://cdnjs.cloudflare.com/ajax/libs/tiny-slider/2.9.4/tiny-slider.css'
          />
        </Head>
        <body className='text-base text-black bg-gray-50 dark:text-white dark:bg-slate-900'>
          <div id='portal' />
          <Main />

          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
