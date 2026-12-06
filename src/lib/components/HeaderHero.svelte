<script lang="ts">
  interface Props {
    h1: string;
    theme: 'one' | 'two' | 'three';
  }

  let { h1, theme }: Props = $props();
</script>

<section id="hero" class={theme} aria-labelledby="h1">
  <div class="liner">
    <div class="bg">
      <div class="preload"></div>
      <div class="high-res"></div>
    </div>
    <h1 id="h1">{h1}</h1>
  </div>
</section>

<style lang="scss">
  @use '$lib/styles/components' as *;

  #hero {
    position: relative;
    overflow: hidden;
    background-color: var(--blue-4);
    @include widescreen {
      height: 320px;
    }
    @include desktop {
      height: vw(320px);
    }
    @include tablet {
      height: 48vw; // 440 / 900
    }
    @include mobile {
      height: 100vw; // 600 / 600
    }

    &.one {
      .preload {
        @include desktop-and-up {
          background-image: url('data:image/webp;base64,UklGRvICAABXRUJQVlA4IOYCAABwEACdASo8ABAAPjEUiEKiISEUBqggAwS2AE6ZQjvTxT8a+UD3vMAqwHqU5Y7oAfq7+t3CAf3b+3dYB6AHljexd5PF2BfVfAHvsabsoX+TzhH9L/JXLOPjX9k/Lq5BTBf+X5U/oT2Av1T/1H5ncaX+1TXSCQDrS2nh/mzaoHRDJ5/Mpz8az0w2AD2xgAD+//6wZ/0yeG6DAg7SdH6uz8WWfxWH6VYfl3rYSwL/A/DJ9Xxb1dtmkOZ59FTgV4FMTfXy/MY24OSGzk4NjeSPMb+qUX+CAR2qh/mM/zaCmJGBi8jDxSsAfJBn+X/gvAZhf/o7G/d78mnh7X4vSjo6rrSsI+EQf5+uUx6RcaSMcH5oVHf1rj3f/G7fobvNTecNnWX/fdUa6ouHeQ+o0f+oA4VPpi7K8UenWz2FLWYKD5qNt2hn/7e3so91lghl+8I5+ym3J2Bqabfa3YYAdBHVp0ppxf+mmRDauXaY6+SFgHlUPaZsqWQHfqo3u+ylJgu8nHt51ZsHudSjWp8bW8Tz9JT33LyEykraTfhtFlRblLDzoELRppVXCd6/sEghpeorsz1Rqqsr7Vwl/8d71CGd8aJzv/+DtG+1EtqJksiEC3nHgMxfOareHRfdSE79kraFsMPd6cXPMmMRJS6L4mHNY0pJzVQESdqe4f4ufuObMsJbrRdPjvKckVNhOf/CE7TGGhFt+mRK1eNiKAlwghC+3wnm86k7ybmaptlL2Hc/09TBOFTI9ZO7e7CdudGzeM69yT6GIkoVQBBWoQGv8/wYVaIf+V2Q144DoJOa0DjsqSSVJCSe5u9XDR1YOmMPwJc2Vqn8EN+PabBo2HahaCeFKpnZPgRKP2iNyaQP8L6T+tm0F1O3HR2gve++/zf+6QFhgEnIzrwQr/unLV5B9x8IAUSnrkFo84b+vwDLTq8mTPSJy1Dkj+JpUNG1qT4T6Gs7++uCP894dIyWnPjkav9lWFBu+omwAAAA');
        }
        @include tablet {
          background-image: url('data:image/webp;base64,UklGRqwDAABXRUJQVlA4IKADAABwEwCdASotABYAPjEUiEMiISEVXAYAIAMEtgBOmUI9r9A8wSif2H75bQiQLkz0gNsB5gP2H9E/9VfcB6AH+A6hb0O+lE/cn9qvaIu4mrM9G/KDKP/gPED+gbpz+q5Jl8t/wGjJacV9s3xTf433Ae1n6H/6PuEfyb+nf5/1ZuqHHks//UM2wwYL2CKNnRdzeQqxofHXRXC5v7HhoZV5IAxTplqegAD+/+WwNoHYECd4RvL6c2t837zRceeh1XRZSADlTBazuC7NU5o/Z4veJk8FP5hi9EBC89rXxqQgqUUxMc88d6u3GEar1vY8fPIhKq0v043ua8RC1FAfz+0cEl9vcRJ3Rtj//Vc0YonaVgKNlP7cn/7/uvKDBw97Pgsi1Yxftf+T+1jfD+f/lwBptRQn49o/fmi6KrWTjwhPc15/Q9N4YTGPl8crfVTGwAOgcSjpd/CJy99AzNIO+g0ueohdDxTxxl0v1Kebu0hccMViDhiC1f7qzuJ0V3GNbuttx1KZ++05ne+uSfqXtd7qZdSHgC9jaarSm8y28rMNukBwcSya0laP4ZvWT7YFTMmuKvZ+r/MASPGobzOUw+jbuz+ZqOH/e35wndboy96nqcWrf1/pJcWThP2DflW/XNjj+KDXco9cayko3mrKwBDH5Kdgs/eI6U61DMeuembD//H6c0JFQTBOpHRg03Dy2VYnmB3y7dDLR0XdHs2H/B99FZ4zu6cLrFkQJp5e0XzHf+jB/mQ88JufsrxLzdcl0D4+g6gIFn0qCy83+MJZvhOO2rczwSIPct+ofX6AZ81sQdnXxzRTLQ5QllsRG6MwPXG3GRvJbaSU4pIkXD5E6rQNdyxlElvwflb2fy6Q/A/u9D/m2cWc4I1IHf/oqpwEj1Np1Fof3XdmMuotX8Fk2JEW7WYQzlRfwoWirbQrhztJ/2CGSYj8shIbRsX9b1cXM+w7wDZfF5/gkWl5Ug5fgJ6q0/FnKPYOVeS+mn80QMTSYFa74IxQ2XjwzbcmP1lbrBxrJI6PKFDq4upIB6YHHe89fM9zTIouCSI9iCzg+Ao/4hXzvNm5dTdasi4g7N7tAV/bGB0z0Tc0iPPghikr2cWjxr+ZUpVZcDVYyu6/gTT9/gwUrqdK/GVSwby9ORZFP/7Y5oQlRavWETpydPR37yQ6DLRYOSuNUD3MHyTvF9gym+KXYt2YfzSysgjlvEHlQz0LeMqd3JtBY5wNrACQwcyYAAAA');
        }
        @include mobile {
          background-image: url('data:image/webp;base64,UklGRgoDAABXRUJQVlA4IP4CAABQEACdASoeAB4APjESh0KiIQ39VgAQAYJbACdMoPHc4BbDOBBgNsB5gPOg9AG8AbyBZgmwL6f4A96Du17GZQH8n+Q/oB0oHh8+xThCeQfyT+0flH5qRcHhY/1/pU/6X3Ae2X6M9gn9T/9P0s3suBz4vDwgf8gJOszwfzSSbK3Io4DMEFLYrrIkxPWQAP7/lVxh7Jq2WLomFbLWev4VibfKdQu28207wov4XsWYLewcVar7tOinzSdhd4oRa0oSGh5xmU8zx5ZJCWqegLmcPhkqADW9De5y94XUYXjv0RjlHM+yDz43GViVrFLhm4RjCW3iprEDhV/9Rt85M/r/zqCg5KHX8uq3YQyWWbGC//Mxv+//nVL4I28Cha/H+J0bK/i3rsJleIRZv/7i531HhpzlyF/ZF5eJ4P1kq9k5aqzPOx83fZ4PRzB7+O9hNUT8Slvyg9vQRWdPPpKVJUAjZ1uxJ8GlopzY/3MxK3M/dJ2SrhH100ZsURn/twbimOH6aFHy+Y6+dP5JjyX19PVH6bhoeP3H/3zCzMLzbhCEWXZzufgz8C39Gv4lwD9PRqJ1OHM3uJD1Heykua62mebeXIvAQ+bRdY7LAPzyNtotwzK9wAt1tl/EWxr4+nfiEKKW535sXVDMYbwj9TlpGv0al3OLE/aTdTSwkyZun78F6nDB9R/l/pSryIxQdDzttVD3eUXXePhQowlNnMJy65tSbraqgrtXYc5+rc7/6ObqHjApHOpv73Gkq+6JUpds2SEWnQxNoZvLB7oa74NS+EskXuxfiVC7tHBTifddNTb1+YZVpe/z/uVmCjpK/xI3wSjroVRRP52Xac1UgbnWe3W2Hv07nk1wbVyfU+/qXdFxKOJBj0/iGzKHRfYv2TCnSc3wWjcireO7u/zZPp3uVA5l5PfYZtt5OImMCX/BkB3GMsiPrUdge6v7GxkOzMBaoUmWSP+cx8La8JyC39xGUEeSEIigoblldh/+kzyngTyzLsyE6/iB8aP1NYr9YKmgAAAA');
        }
      }
      .high-res {
        @include desktop-and-up {
          background-image: url('#{$cdn}/images/public/hero-1/hero-1-desktop@1200x320.webp');
          @include retina {
            background-image: url('#{$cdn}/images/public/hero-1/hero-1-desktop@2400x640.webp');
          }
        }
        @include tablet {
          background-image: url('#{$cdn}/images/public/hero-1/hero-1-tablet@900x440.webp');
        }
        @include mobile {
          background-image: url('#{$cdn}/images/public/hero-1/hero-1-mobile@600x600.webp');
        }
      }
    }

    &.two {
      .preload {
        @include desktop-and-up {
          background-image: url('data:image/webp;base64,UklGRqwCAABXRUJQVlA4IKACAACwDACdASo8ABAAPjESiEKiISEb+qwAIAMEtgBOmUI599J4idyuABtgLsT9CvpTv8tQAuH3zw5oF7uoEqx95eox/ZvPTzfPTvsBfrZ1cfQz/WAQgk51TVxkZU+c3AsB0TvuTXRNggWr8I2EQmu+AAD+/SZHmWED+Rpz98X1HjIjQQBLh7ng0oj7UzFyFQTKKh8eb2rHCKSi4UgVkqMk9cxyeyv6U/6Hel6PbsvPH3PgOs/IRk6dI6z435h/r0ZPueChJI3I3JApy90CemJqBvQyxmdQjUgw4fyF/cOkWVx+9ByYdDFPJIrV9ODv6EC7S8neXlrofvTTrzed1v5x4KI1O76Ckf6gaGHtc4z/zol2n/3HVyjs7bkCA34XlwazMvXBA704FZHVjE0PWO4t70/5LlPzogEwRnG0Omi6vhQHnNCziehj7+N31b09dusdRF45XIH9qgNx6sTs9EB3MIw3Nq0udrYwDcNwf5EP4OjD5nU+uytjGnxj0/yc2gcHEDS31UtInyszxp6lXzw2CrWPHZysqY3awyVb9cy/aDbJXRIKWEMJguZl6b4gX1nBl6LRM4b/pkXsvON/PrJJlww3grTlooR4rpyViCJy6YzjPO3kfTObUiUNVwpn99s51lTW+PsjJ/18PFTxYjvj7IygsYuqkfps9nmkRHMBdQYWdfnI2umIMG/8EeXifn/it9uEKWBp9QZVazlCG20HzCDsvBPDfmdCQv714Ydp2YdtYSkpZkw13TzoWKep2T5dNnab6MV9CGGdPxiA4cFlkPbnSKDRFM/Zhn55AtdyuODK8CmHaf5cfW5GCkZw1HAluNPr4Ww6+O8Hxh9Rzi2nakNS5/c7boBokGBP1VH3vXn1OAL2VqYlp7H/U9I/1jHIMAA=');
        }
        @include tablet {
          background-image: url('data:image/webp;base64,UklGRggDAABXRUJQVlA4IPwCAACwDgCdASotABYAPjEWiUMiISEStZggAwSzAE6ZQjnb0TzBKK/T8Ub6EJye2A5of9gPcBvGf7AewB+qvWcf4atgdFGAGsrdBFxtID6iaebzh+gZm+VCvLA9g3oABZl5XQM4k1v6QcTW13dcPfkSflA32DYQs1fbPComJ+mv/u4A/v0Yr5mS1pluK9keNbIOLg2ut4qzi35XQyKR2mUoivtDP3Ic2V8bbPJNtksIztKrWKxxfcGogh3A/CaEAGHJ+Zo2RJkDrRELu1ndlTVeoadoxqEdYRTw8Ld7s/nXgIXH7J0kOLO/rjtuenpi03uv1YDnaLSY8ipvn+YyjRQPbjl/EFNHJMABM2P33PmhGB2RHI9WvMqo7Vwbf5YhdlfuPwXxiR5YSEDAhJZ4rhXQtXGurkQALBb1XlL6yMfKLCc4TRHjqqr5UFbhg9gwKxCW2W+dAOTTr9ujJIQHqtjYUkY0q/uOxg9HE0QJMWXE9/qwgdbSPIj67y+9RLmD26w1gYcS7tOfi1JhCV3ELd6Hlgc9xYKqJ5hUQe1GtI6Z+cBmYTPu3NQIW6vtnYjDB8/azzEI65m+PAKl8+pI7zY69bUUC1YlPh1zwl/0jnRl3ONAYsfAhRtZMNTzparpCX/xTdfdbQiwdoEfb1lcmd/ShM/eKviUufGWo7XvTO2GbyLf+zzARYpR63ZU8VxjiaoyLsaKeUH24Lp26ilYQrjCjvqLP0eYp2LTiHLXvtjEfKUa907jsOvP2Cj4sqGt5+pWOwmG8f+6oeHf6SPDJ97tMUw0xV6046y70crj1h0CTz/Z7eQUpaBYcts++7JU6xrvMJW8CpyHWmeLuef9BZzq/4v/uels3elpEKlF08q+sCsKkEzgAhJjcwH8qYJGgtohbxYUaOqQKoYaNw1fZEep+FvNdPTZdd5T5mbqaVMRCKW390OU8gsvfmsQKTTI+1Sbw+TX+dTxaD29NUr8oJVHDsZTpvypqKDEkjUORrYqd+1a/jy0uzxQp7MV48AAAA==');
        }
        @include mobile {
          background-image: url('data:image/webp;base64,UklGRnACAABXRUJQVlA4IGQCAACQDACdASoeAB4APjESiEKiISEYDAYAIAMEswBOmUI4G9d4qpw3gQY/bAbgDeE/QA6T37ZrcEaRZ0fgMgLfBlRMAPqj5O3HsRk+gBne1Bejx+uRXbQjuOG/Iffn4FcHqjRl+hlBqxpBKM6uFBXQAP7/D2PkytoiVru920tc8+4HuYaVWGDBXsiR/0nZ+wHV6+4lrDPK6hLXfYpPWbMsAzy8ReHwm+ZhDt983TcdJdS69FOq/9LE22N+ES+fIzzMA/85kBDFnOt6i6CuT+PynSop9Neh+ME87R0aVZeCbIIZFhWs/xgZtkheYjN+CUZFgmRNIPN1M33MeunnCR81hOOqampIvnLeRoU42lmSQwrt0LKIsdiqWZrNHOxro/rXJ7VgD/uzcmjbA6vQ4BU4nwPmZO/s0FSO8boAifQ9nL6CfF8zXza6SCTfmXY76CqWQLB042wrcjchNms9XamxkSYaDJVd9cvDeQRLXt7WXIXbZ0dwFsU/V0R7nv+fXV8brc0aqXjeb0DJh3/MGr5H73oxJVt4bJ4ThcEkt9LwaUM5WOrg45LsX8DvfJqPfYNVw9HNT7KF9eYkuPv6WO0VJT5zYHT+Ye1RMOldPoQsVjEERJraD9+VSoMLZ/yg7TRbk5TsgvsBWhWUNqi3P/DENMcGN6Y50GPcHyHKQ83IFD4wxbKxvTprtP1dd6vp+rvT0zrT/3G6+TunDpYvllzntoN0fqotfWxnqrLA8xj/1qRwmfGvPaykCNTfK+V8jIa1Cn/k9TfoQsvz/pyz4T9vjE0+++Xk8LTCrVunUg2Dr8S65gKgAAA=');
        }
      }
      .high-res {
        @include desktop-and-up {
          background-image: url('#{$cdn}/images/public/hero-2/hero-2-desktop@1200x320.webp');
          @include retina {
            background-image: url('#{$cdn}/images/public/hero-2/hero-2-desktop@2400x640.webp');
          }
        }
        @include tablet {
          background-image: url('#{$cdn}/images/public/hero-2/hero-2-tablet@900x440.webp');
        }
        @include mobile {
          background-image: url('#{$cdn}/images/public/hero-2/hero-2-mobile@600x600.webp');
        }
      }
    }

    &.three {
      background-color: var(--green-3);

      h1 {
        background-color: var(--green-3);
      }

      .preload {
        @include desktop-and-up {
          background-image: url('data:image/webp;base64,UklGRjICAABXRUJQVlA4ICYCAACQCgCdASo8ABAAPjEUh0KiIQwGAwAQAYJYwCdMoMuzQhnmufd0wDeXbMEyr6Gr9NWtu0Be7No9NewF+rm+qh2ULUkPNdtmAu1l/I5p2BpzmtgCb8N7xRZ7xDmrgTAA/virmJhXQ1jAt5H6n1apB3oI/AJJOWnuuo79dsMw87ZS5qRwE531bTQZyhGTxPrTkLm25PfU6dMXnfR8UN78kimavCC+jtZHiuKuBcorDSoi7LSJMD++RS7XhyF6bnTOk5hsQvMUBRTVjWI6joLSTIcuOIM9dguf9JT3TJNFmKI2DP84aqlRa44NGvPSM3HlcdRW6Td3/xJE+0NQ9s/yzE3AA3KSZzl2BAqTTZVUKIHtt4DYmDDrIIkShlod2zjdQtj0i0KeAVPNOln6SiuRl4C+6kJ/ClXBLUuiOYrTSQxzn+5mcuyTkYNpH+R4WIWdrrl+7ZaeajbfCA1rCnqv7Tr7ef/9rCs8QwnAB5x2XVsus+h/98Kod4zDry8mtaX/Lv3mqeNF7y8tiBEvnzIJ+oO2C7C5iLHaDpWmD24tv3nWvLiJz7jpc8VLLs3InlsCTfXrvHVAh4fBgiYtLp5fddPrL3uovn+JEy/1kH1GXrrIlp2r4hVUw45nAH0yM4feJcaQSUqRDRsaaj6DHy11dEskQ6zqf03yI/SoSaDM5tBEKNrjJk8/oMtTrUn6HLteSfnkfzmn57GGlKDL4C/6putSi9/Ls0AA');
        }
        @include tablet {
          background-image: url('data:image/webp;base64,UklGRogCAABXRUJQVlA4IHwCAADwCgCdASotABYAPjEWiUMiISEVXAUAIAMEsYBOmUJCKkB1NhTeiDbAc+rpju8ls6ilcWtyY/4zfpT2DP1kB0985YG9O3gt60lYk3eK2bB8nBOHe6R8fDg5q2csyZ0WkeAA/v109u2fy0JKV9zqSN8PIB9UyCXxQmYhZYqvrPd3UBOdFGN9C4SDYnpCz4Yzki1fNOE6WWyKl/534/Qk3NfffdkUwe/3ieCS5sfS3Ix8Yau+NxTm8ZXAozADVkn/xF24EimqQUrTvbm7uTvD6Qi5Ep0dxnVrgIWtZOhsFm2DyrvTzkI+qL0BdYm0trBPRwUrXdHb8uvQpbAuseW16Ga2a8xnNVS+3Y4/aXtGiRXdPWur/vsujlLfJlX+26PivRVYR5o6tNuV+Ff/nrn5ZSVXJj6ITo3EWO1Elym+HZCps03HmWoyrCt5+r2u1qJSW2eqCGNNXhKHC2ZbhxopstmeHmf2HPempdPicLLxlqvL8GAMM5Z2mkQTecXZvb+n1xWDH79ZG/B79jyf+ATmxm1fQUMFOmWr1CydUaW/EI9E/lAQBBHvUsB5eYmWgTCYHpe2YURvl9DU7iZQOW8hz8+/Ob+C6CZmfvDYNajCuEiW5rPLOLD09SCsy8QN+TInZ52df+GJYvXhIb/2rXvmWOPXZ4xRP00PBiJvBTTOQdowA9kkLgiK66IWy+AceRdCjcyLBmz8KfAJTG4HDAQQb1/vvIzX1MossUSB+WtYyVVk8Gm7qEZMypufEr3vSflykhwXUbD1Jt5MBbd79drm/Ujy3wKpVwGxEduRv4p3pd2eZZ7kD8GPsdTn8aXCE3BZBv82hHkPGK9gL+NMAAA=');
        }
        @include mobile {
          background-image: url('data:image/webp;base64,UklGRjYCAABXRUJQVlA4ICoCAACQCwCdASoeAB4APjEWiUMiISEUBVQgAwSxgE6ZQjgYaNloGA2zGhq9QBvLtmCbAvl/gb1PT47dR8P/n3EBpApmPjH1Cejz6FYddlqZL61MY7jRHqc9jLzOHE9XRZ4yz9kL8XM3AAD++IVBhjD69Qolfhdy/5hGqldoIH0qkLdz+2udF7H2uDAlL8eXpj7WN2Vr48IJYqBzHR9dsnFayUhItgXdLVv1DfmoMDD7WOeWA9KFmfy8qmr5AUAXoHqx/U5fXtThtek5UBq9e9k3iMOunMGsE4lFiE58m1rfyLuXKHetrysmfDA5qO4Uc5l+RHvnw6rxjsOOAm22S0BBvm/c4/XkGJ0tDln0pVvaA9be/rzT+GN9DeY6qi+MTRVh/6ecbhFRlclScgMfxet6oMqUlARzMlnCgkDTr+nD6uKv292+1oHXK/EiQ8Vy/u8j1/8/JfQ7AagqjgL/bofyhJrDCOBV5/l5azZ7YnXfz9hzzVI2OMZmR25Qiycdfp9Zf3FvQzUKVMXXG647eW0robBsosdMaMIQ3X4Ehn3GWNqMUxeB2KDCnHtNgzvTWDT0YGozlutSr1vETwvsc63KMyJERb9utQPYdyfvWWzcJOUGqhoicTR8A7yzZ/G/13Hq4C5weujkIC4k2reoV20p+tvcU6hm1BFd4RuyokSnnhtObnOSWGwM9GIsM6B8Is4ZRxeIwKaK0SFjZB7Yv9I+Dia+YzuTxtlVLKMAAA==');
        }
      }
      .high-res {
        @include desktop-and-up {
          background-image: url('#{$cdn}/images/public/hero-3/hero-3-desktop@1200x320.webp');
          @include retina {
            background-image: url('#{$cdn}/images/public/hero-3/hero-3-desktop@2400x640.webp');
          }
        }
        @include tablet {
          background-image: url('#{$cdn}/images/public/hero-3/hero-3-tablet@900x440.webp');
        }
        @include mobile {
          background-image: url('#{$cdn}/images/public/hero-3/hero-3-mobile@600x600.webp');
        }
      }
    }

    .preload {
      filter: blur(5vw);
    }
    .liner {
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
    }
    .bg {
      position: absolute;
      width: 100%;
      height: 100%;
      .preload,
      .high-res {
        position: absolute;
        top: 0;
        width: 100%;
        height: 100%;
        background-repeat: no-repeat;
        background-attachment: fixed;
        background-size: 100% auto;
      }
    }
    h1 {
      font-family: var(--extra-bold);
      color: white;
      line-height: 100%;
      text-align: center;
      position: relative;
      background-color: var(--blue-4);
      transform: translateY(40px);
      @include widescreen {
        font-size: 40px;
        padding: 6px 12px;
      }
      @include desktop {
        font-size: vw(40px);
        padding: vw(6px) vw(12px);
      }
      @include tablet {
        font-size: vw-tablet(40px);
        padding: vw-tablet(6px) vw-tablet(12px);
      }
      @include mobile {
        font-size: vw-mobile(40px);
        padding: vw-mobile(6px) vw-mobile(12px);
      }
    }
  }
</style>
