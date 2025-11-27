"use client"
// import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import BackToTop from "../components/BackToTop.jsx";
import "./LandingPage.css"
import { Link } from "react-router-dom";

// Project data
const projects = [
  {
    id: 1,
    title: "SmartHome Pro",
    category: "Technology",
    image: "https://www.buildi.com.au/wp-content/uploads/2023/11/7-mi.system_3-scaled.jpg",
    progress: 145,
    goal: 100,
    backers: 2843,
    daysLeft: 15,
  },
  {
    id: 2,
    title: "EcoBottle",
    category: "Sustainability",
    image: "https://tse4.mm.bing.net/th/id/OIP.OP7zi1z5MltJubzHkzehtgHaC7?rs=1&pid=ImgDetMain&o=7&rm=3",
    progress: 89,
    goal: 50,
    backers: 1203,
    daysLeft: 8,
  },
  {
    id: 3,
    title: "MusicFlow Studio",
    category: "Creative",
    image: "https://www.musicalmum.com/wp-content/uploads/2024/01/Crafting-a-Winning-Crowdfunding-Campaign-2.jpg",
    progress: 72,
    goal: 75,
    backers: 1856,
    daysLeft: 22,
  },
  {
    id: 4,
    title: "FitnessAI",
    category: "Health",
    image: "https://tse3.mm.bing.net/th/id/OIP.tfUd-ds1yvsvp5frOZIQ_QHaFI?rs=1&pid=ImgDetMain&o=7&rm=3",
    progress: 156,
    goal: 100,
    backers: 3102,
    daysLeft: 4,
  },
]

// How it works steps
const steps = [
  {
    number: 1,
    title: "Create Your Campaign",
    description: "Tell your story and set your funding goal. Our team reviews and launches your project.",
    icon: "📝",
  },
  {
    number: 2,
    title: "Share & Promote",
    description: "Share your project with the world. Build your audience and engage with potential backers.",
    icon: "📢",
  },
  {
    number: 3,
    title: "Receive Funding",
    description: "Watch as backers support your vision. Funds are transferred when your goal is reached.",
    icon: "💰",
  },
  {
    number: 4,
    title: "Deliver & Connect",
    description: "Create your product and deliver rewards. Keep backers updated on your progress.",
    icon: "🚀",
  },
]

// Success stories
const stories = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Founder",
    company: "TechFlow",
    image: "https://th.bing.com/th/id/OIP.Y_fcfKZebgGwNA3MrOC4_wHaE7?w=252&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    quote: "Crowdd helped us raise $500K in just 30 days. The community support was incredible!",
    funded: "$500K",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Creator",
    company: "ArtStudio Pro",
    image: "data:image/webp;base64,UklGRkQdAABXRUJQVlA4IDgdAABQ8wCdASq9ASkBPp1InkwlpC0qo3F7maATiWduZZrn3Wj2ANrAa0YuI9lP+Y5k5UnmBzrI6W4AoR8Sj0V55a5AeR8J/7YMmm/Gsu7AUGEJ4jvH/IVEqVoJlFNJ1c18nhrbj47OcgfxAvnWKL4XoMAXaVSf0HRYyu+o3bPfzQ493PQMjHXuzQo9cZa+evj0pc5h0gzbsWL96tvsSfKoDJNCSnakykRGlcvruOCJ9EiNg4ZLlogXcEXzG8gaaI/xeYO49qiQihR8D3gscZj+tv5eY9YHDOXbeFmaAZt8MWHJR3ARrikhF0XG/cAv38KL2+uea85kzetYRH6VLdTildFldPchH3Wba08p/OX9pt8gbj0+6nm74seyr4zWYRDWxT4pmzghMjKbplhqSFVAwno9iDBWFlQXvOAwP0BLAgdWQAdIrpTK+At0eGVDOq9rEKyzeCmujhh8tZGGEv0kZL4bGqpu56mWeoO82Mdfl3IZdXnHk7ZMFETRGRVGPiEm92zP6aQ+KjxnNv4rAKAtIhbTfXj+Wl90fX8xb51tYg1xIKUK+1BOu42go+358NY6xlh8XzlpmAVFVnN5vRulFBfVbc0fcmjQ7knl1x/fWE5+hY4TMxkZYUrqoJTIRcG/HNU0SJQIUFLZIeUznPf6h2lJEbdEczt4p2Fg/RA6YVmyaSB/nBnu0U31U/Of5/0INVUS3mh/um3V/udaHrme8B3fvwVSkrl6dSGQPncwKJaggOvO2b75ZqDtL1sBJc7l4TdJXqlTBGrjX7cf0kDwadkL1HPnbcPI1M2aU71Bz68pnZsP6DcRxBkvWK5fvF44X1e03+9v3QUrCZ7dR6IBtNduEBD3oOPtHnBJFZyqETLba0v85AaQhKxlTm3hGXcPedznfPV80x8VBb5kl1S+Ih8VxZ3cbEpTWOc2AmtIR+tptqzwqCtwVX+jsL7jHtfwNNbjHjeUHlw+uH6quzIJw44mqnC4act2yLWhQGE948lZFT/TpLmAJ5hdqKNkAmhm3At+7OCtSJGXjpYiTsJ/aKT3oMwpbP71wALpOo1MpCRu+C28ymjB5uRjDtFMzlDCzQ4R1cMzZubVL6/osCagi4X4NeIaoCojxVjo/adxRIG+0BfxjxbMCP4dPp/GzzrSa69o5Tp2PcHnNOaS5LikKmYUu3YGLB8GumrUpjPOSbpXVm/a6nKWRrsZFqkHz2v5omSnplSJOk7cOzxxSIamyvfNlM2Fcn+Nk7TGWenGxMtY8iQ6aCWtCggOgYiLvyljkGm7HxQx6yiMK05ha42BzKd3OhWkR7GGtuw789HwwiuRrVwnz6IFUDK44OOsnUNOz0g3MF1R6GyIxgfMfK35Ay1pCDlSCVNTK3a7Dc7zjuGzYx+lrZl+mVsb8CC4oOH+DpTFpfBKi1Sc/u47+SxDaE0FaQA9p9MJBHEOSwX7f4RLJihgExxlyz4E7OcMI1Ss1/MhGC5mIIugMNbrHSxQSrtLW3yeXXM8E6AN5zU4JMM3dixCRjHpHYcJqnmjBRp3SNKox5JCrQkDacue7Nl9CFAxOJu35C8aXQ5w0P6yrlrw5KoCwEtGBql3CQ9siR/wxfY11Js7tipkqgRvknHD/frfNQuzaq4NLujualbaKgTSS9XpalYN06PE3LeJlKzeQDdddnWVHDARPoppHHNm8cx8qxo+zENc5IU6zt4FIKWIXybfUuqcLsgYTq5ZsnDmwlhGPt1O5LUr0dfkbHR6ZdeiUGx6CY4ggZTubz/IM9eMNjlEU+RL8CpxngtH+jMu/+sXohJHctr/K9wWQIbG67Fjb00zWZ0halbCYfWIZfOVdSBnHIOudlM/Onll+6qAVAoeP7M1GADAtWIBn/uuKPXMEQPqeEwgR21wQ6cxhWLFNACAyH9u/KHSn72sYdOdPCmzNGFQf534qPzecAUg4C2ONdj1bHZLM/EDCKcGOQ/eYxMlqMCJkMiDiW2F+3rAJKni63tc+0fvZtJAXneEtZcY5QJ8zzl7iI7zNpIPnfLbYgje+V/FlwALKcuKMGBVJaIUmBMv3sWv5NwaXPTSldiHwbijEdQ9doiRNcfldYcnQTW0H/yU4YOTx9/A6UOjKh0LmD7hJU7xPrqctKY9L/eGGhcmfloJZvkzeuaTELv9ZcDvvjh0vKGoeZz9Vs4NeHf4MXCmjtM/FqmPcBVExU88VR9K45Nh0V850LOAFIi7Hzuftns+Dl5OPTfnk09tMgZi6D5afPrRr+eM2vTkdQ8d6DsoX3Gx8477eD7tcBTVfks1B///51rGe82n7gdIQ7RBGfmcIoWqFQUYC2zsbxr160K0jEjWHS1PklYmDNh1keL4desmI543aeAFn00M9ggRZNEANUqQYTrnCZ2ueNQvZXrNr199okylktwBGFTv/+wLFvfWjxf8U1luD/cSqh6oVlTrbdC/Y7lMcZdqo8JgbwV3fhQD/6x23Y2i3SNJ4xCArYCvo1WcQMPoqT1NwOsTbQAMAxAk9UfH5Oafq7MrQjaosvz34edSMAhLyf51/uHwmOAvIDlSDFVQPJwqYHFewJsDdOdMRzP3uWHNO+ykIIJ7EVT2zzp1yB1Zv6Kxf+W0AAD++0Z7qZ5cttR/7KnHIpkYmkiIZe/BCV47pjPywgftUBJjwsZIoKJNt6NHLO+3x1f0iU+zy5oZ8snr5E2x0Xh8sHLRMFMHjcltxd0pY7ICFieCNnG0FF0Z4hjsZUBy6QOoqXU4bBs5sVpMJLNSuETne0B74pquTmsA4lCkpSAHk8mM20l7l1VfLezRX5pIM2/a3PAwIZQTFMKPHw7WuAKfB+UiqIzK8rOj0R6WRAPdjBEuSKlUR8L6ZgNYRvBBYhJ4nAx5MLAl/cTCX8B7rOT0TgpzYxA/J9MC2bVFhW2SxAR2M5ezKZR4yRirSETxTJH8GKJ9axPB9IMVRrCKDePLYQAb0eAzOpr3B79OakJgq4bDBv4aIstiFCcAd9KSM9N6GwLQxNOP21I+ObR+pIcRTSTgLdmio5iCopk/Su2o99EkN+MPB+zMdU3KiXrt7c49psLL5Gaq5o4iNqVy6y0dsvPi7Z6CZFXIwDUBa9gatnvHKHN+e95uIZc8u96xvkqg+58985EToZaUlrDpeARVAKXyx3YOIn/DLr8BcpjApij21GVG6bfrLqD3ZdAyLO2/zJlC2w14vDtpueFvYNhGLhYKjqX9CorrCeiRka8/zqFmVO1A5eWu+6gENyHo9JP++SPFmbehMpa1giPmlDEPD6pxdJWWvyUrXAmmNjqdgzKn6MfNvG5mESNaD/CMOFby0xMjU1xb3va5Dp2HrqUetyTTWQiyknq/9Qg5D3cyZNCar6pSbrTX/ycpmK6OJkO7N+fzDp6vOyMYK4uG4QHS785X4P27KlEvRgbr5/+HkvQ9dckB6YzAF4BrwcXRfd9fpa/X5w9Cw8vd7Kc1owI6SeGEFv0US0RhB/hjX5+rkLPVGnDqGTnJG0rgNTE1PfrPMw5aunN0CewCe6TJyM1BNltp54aSMzmSqxAnIxV52xzfPMxAKSKkKu2zdipt4587gIQlymqC/Ur81yuLo56UTHlz8FFRULf0GyLZfxCSbvNxpieMb6UrFZr63O9Cn+fsqpXfkROPdOXOCg+VYGCvzt29SaT9J8QeGvj/kO/6EumdyKrRD4DfyLoAwkq4NQ8c1Q81MTvDHHk5Pw+t0AK1CAUWmsQMrORNGfNMbTeQHxxiRHDKscw2eEVv+h/b54suYv6alpUb0dxsYje0MPAAPqiB5EBxdz37GnWlUjOBo/GFFHTnmRdiNzYjIfDiEdz1N0tjR8wZmGGQxcsiM5qOY3qEogPhv3oLpI86CC8A1qXEjUACm5J3zB4RrzKWdycb4ThVgr4avlKxVSrXQVT+kLm6Pu50QpkGng3M6/u/CDzQU/HCAjWJu9L+G6rIVhtNiV2bVNTDx6KVqXn/FzK5qbv1GN7c8BjC8cpmWQM3zpPEM58QSEjIu8VjKnA+NgmWIUwlQpyo4IitH4/GJExNqu7xVp3+ZrTpWWz4wkHtCIDg42y5LVBGCQuYHiNqtfNJVIxWweNmnKqOdk7ZHzgYcOvn24Tmr8z/srE1RnUXIXJ1JDPX3Dbli+wJ3tu5hp7zMHPGV/zzRPrbXiyJGvN3JIBkg1iK7G7D+asuR8ALfORIn6UOoYYWtIQ1K4H1vosPLcKz0kVpYYIu6jBcQY3u5kKIzZdAj59C0piz5YEDiDEYrsx4dQILJdqhdFom0uCh2PYCV/cyP/blPX6Pm3NTI4CbmlhrVgI+nBqmfgbnPefpUSOuWogxiEfuv9vnoJj/oUf6Kl0kgF4BOZ5ugzRD/D4iTD74T7QEbjohwiHUmhY63ZC1ymW51frBLM6BgdaRCblL7l+9sy5x6dMyOg67g+sMBdQHgIzLrq2WMQiyRICQM6AvxcVWE0lJ3FqA5KT1kc8dxagx/SFINLG2a/WrqebyLbAJvEOUZ3rXf6i8FpUEX9Bf50fH871XLs7DxrIVhV37Wd3hGfZZB4oa4GVyESi+1eTYl382mR1SvOIE8sODDjWd5qIMyWpeCSw915jcElX5q0J5YEYgh1e+JRUJ+Ti8koTfjd4ykRiVvkr3ayJTlvJE3biFRa8ifXyEtg5YI/5mMt673LpMwrOp2RjhkNL3NEmgcESb9ztoRtt1IHR+Y2gMZ4ycFxyjbs+Opj0r1dkwJL5qHuWtMPfmlzMfjaVJKtaHdym+bXg4H3+P/ZDgTQ+5NaLABxRJXebHaGX9kV7UyMgbgYxIgc+5M+alfg6yeBU6/hN8+ICWY4Sbfq6u0jYoPa68m4+KzTVmHmZoTDZkre77ZSa5gaZY5/MAdvRpsti8qAKcJyN6RezJe+zs2VUlLoqMS/UJlGeBHQKibpLls9UoGKGcQu1mD2/0M/Gx9N+CFxvUS5iBvxg1ri2/W1UxxEWSyzgwBEtclaifLoZWMHXBX1oh0x8JaPpHbpF0jh0RVFKXBwpvfmJhT06p/fBc3BzRubYX34HsLd6rgJ9PN4BJCWux/+0VgUBBHwKoTjwGLKk18FK9OOsr1mR+70vSAx0LMKKBFwdmhp3NKPPEt+czFN5IWI4eSlCQpDQcErHHnqCwuoa+1PBMh5UH5+UtLZsaFjPcgiClS2m8c2R6T7/e0ACS1OxYUlL4KjDQ1zzEswRimw1NvCgtwrZfNjPS3+Pb8qJV9542h8oLarWoirmDnbIHChEANfZ9wEpcylHVYQQRDVYqClAHFmNsQdyI5RH05EnPn9gjShXMrSJSniOPNt9R4Fc2Ci2jApWSIwSySu5dFpDWCtGakVHEdT9ryGG9/XiXqnJupEkLHrJ4fZz/11G0cMLQEQR1ppUoNS7vITG4Ra+VWLy49c+EJNmL2yiw9lErmSzBibBA82cxtdHuNnelO9DzVTx1E6pNQOK+XfgWbaAeWB3oXQivFzXSGPx02eV+eUNZes0MqVSCRfJmjMv2Srbz39o8AKTDCtKXmUorRE2tRJKI8C1QhQ/TjDlsDt8igPCapA8r5eZW45Ijqx5MGNpjDUdT1QMJPecM+JncWqkP8Knf5K2iY4f7Nf9fQZeABuN+638d7jMy9dOl9wM/LoErr6sUd3jsYW4HGRZl87f63i5wa8ExA7UBicSwY6cIMFdEOYGL8G6EvKVgCDaUc3KY7y4EBA8uz6KlWtKzHDzHuoLm1g/W7tBRf5t/8px4/5A2+DSIIgMJS3N51mmXxLpNqxzVTG5JLd5K5dPKkBuG6E0kfFr/QbkuvlQnsKz3xHbnnFke6UyVbFjjQ5nVwhKucd7+Vs7kvJYJ44MVt96Z9OP9hcA7wmuvCL+ibpdyScaOWNVBXF2xGo+RmWtuWaWMCxiXVoy2ksor+jX6rBJn/DyZCdTcbVBiZTfSFshXDuPbE2rd7v28QvxfI8+OicaNTDT+DqCkhDJl8/DNuA9InjuERMW5WlhZ7ZZWEmQml/+nSNDOH9YxP8Jw/NQmWGtHfo2DeNynOW6Iv81mFLoQxZSF3DC+37SYUhwlS1lJY8MjAsBRckT+8No2E+z6oPOUZHhk3JlFAblDguA3yVxXQJYxCQLZHpnYdd5M6qSBZc/79KUdNspnnPdD3os4qBny1URSgnX+G0ADdVTm2QCpF/DyF0dm+JPs6Y4ArXFyf331s1SmwHvQdYdwZsMUh759++nNTHE1uS9ZOolzQMnDkePtOcfseqQfD24q+TwXRr1naLAPOlx8aBV8Hnsj8Mvi0pfb2P/zOVd5eZ9zNRpSe5MKZih33u2sbXctTy8okdB8hIHWNP21hUyeEhknA8d4TrqNNC3Z/HVaDEQ3lq9PX0Rn7j5mGKScuICB7x9l6PcDlvxWX1HaGL1UBSOW+Hn8wp65BwdyntdAfuzsJkO7rH9tQZYtsd4LvThMqAzqJopaZdpDIA/ITLYymyp2Cz1GZJIdVrL7jOFJihcspatPoXiUvRCFtdmNXCkInCyKk4dUh9EcXWNIQe1TEAU+dX4A+3aQxCt3tAN0I9bLGyb8FG0T7/WSOIqrXhL9s9zpVo4wcarhqqLA3zKi6CI8rFjgXOIDVCqUpekfVB44wW+zwoBD00Htxnc+thhVqwIveU/Xf2Fdo9dP5kYJMLzzUK5SK1vbEg3N067rlQs+v+LwlS/WbjSwIJcRCBXEDJVXEFU//3Xp/1ghDwElUTfPl9z+3mxsPZm6Zfw6qF+gUkyTrW4PeiZxD4MUa3d6GeZy8pXqArS+UvIT1+Uw9Gyt/KEPcDYmBmHjOio/mTCsmAgDqSFrIo7wUkNAQwMGN2fCU7pwvmf3/EM8ObVwnP2QOwEDuTnVuFlPO0nPdmWHC8ZFxWbVHO8LPzTGwhHrfmg16XTtU1lbcxtJv1HcjpeJU/kgOCf+1CIzQrqZFphmGiWtSD+w0LZ85RKnDIhQ1FUZanOcOIpoggBMyX15QUeAImHAp8k64SG0NUBHU4R/zOeyyrybmxOQo1BzCrqxzJRHcUZa3/bLoezVVlwAY+qQUnvmqQEXxkO++C7/DwIvy9B9/RvXug3f+krVc0cLwQOizlvV95fROjAajevrCWxLgoEIDqulnM6xIItc34YRlfUPqN8eLEqHXxSMPaDKxxIjNelM0BFM481DeiDY8sHz4dWo41+MWArRrts+r8EOcvB/pUstBBKFoao/pukvTsNyMHaknQUiOFsXSgoD4jW6Sz08RR1kTK/lyGOLEXR/44GPTjCQuAUsaV81aFJS0d7b2y5SBLd1X0HbmEKQYaZIKW7D+ydwPt0TPGxKhb4bE4D0UTXrFjXCtFaTohkiJ3Rc5ceLhZ6e+tzB+xI19hRemgpwylVnkDCR+K1yRubVd/ro26BDZ5iYfM6nxDUAk7yW/H4jPZxyyJbVK5BXv3+CPd5LT7VFL6gWCkavtNYTC6/LMALltRoL/xQXerF4tUA2uJS8UUDO3LjSpJ1mhJAsheGBYy4qZwVjQn2xTWI04LWuD7rk/e9rSlZJTPmjIdkShoov8Zd8LCbT3IniSS5OMxrV3ldId9Er5a/sFvSCClfyylUjrpPznfQ6Kylw9306aD9XRasCVJZiE90gjdbaMsKR8fVMnyEJLUNffn1WhwKcjV3zH4/+iibGFLd9DqyVfXXgLlGM3lVipRCFd+yTzwFHxeS0lxEAvIxSai5duuanrbLi5MgmGdwPgkvqxDoRsW15lGrfzLqyBPC3WSzwttVCuYnSWiVfG9jXDvyEcSE3vIFvLtaqSQR0dcLwF2h8MmFTPnKvVCy3jAJUNEYA0DZwh7y/TRSkiDPS7OuwqxfkPxEBLggTquEumDrCmvecyDqCeET9ZT8CQGHtWC6/Okq99G7ZjfP0AvV0iByaMWAhIfg5o/at8wgRiTnPXor8rJtF4G/gUX4QNYU4xIYGbnH1F5Hvl4ZGj2n7/nmcw7MqparrXaPGJlqs4YKP7HqNIeXLpYFA7FhIL/TkIH+IHd3dXG0rEyCTw9n1rCcL4Ri7KBTVZLQ2foglGAKQWlsO2JBFknpfgTa9Dd5QX7IjBXbPdqeXdEBCM/Rj6KuoakVaGbKLI+BwLbfT7nC6ApBTWfFc9CPCGN9vgTEfd1Umeb8ubW0gdsEg4YIC4Ciq4TRJ14Jm/KnGExxlHh2x2ImoNOYC3PGbQUyFF1TMkQiiVfIkqDySdUykSKynVGGE3OeVLx2SLACM4RU/PRk7dVGQ5vtshlgKnSlzxzs7v2TV4iTwUGfJttxrUA2mqNCyIX6xR8NETLqxHwyis7fmnuWzH4cj2ykph5PNl5BrN9qtBYIMZ0hRBnlSQ/SyPOTmeCrIQRvy6K76Kn08dUGuo6imu/VtlfPwLAeEmjI3wGHMS32knM+YMKH36+cWQnWRqQVlx+o5OAjtfXPryPzdc6EwesMla0qTgHY3pzD5gDzdjaa/lkZeDFIw71XfhdfUyUa6SFHv2j97A5m6TotH7kttvxLmK70BXTjujukyb7rAXCMqM0yrKcbuCBX00UTjwCIGF/2NeRj+n/RJMqjqhZFkETeHG9rBpwVdQVQMFDpJU5uyHX8vMKZMc1/aCzzUH4VpfUtM3IpfgvGkevT5YTa+GxGCe0UoU/8Z5UQvixQdqX/PZMAhjcDgyN5ql7J6juWvD2rWwO+HsSan6Za/TEYx7S6G0s0b7YbZ/LPBsRDXXfsF+VBJsH+uS0Xd+UMEmG/aTQmdK7PrclSzaTEuEHHS9zTHAXBbF5J7+ysJpVEq3+5uLIYNguCSKPch4qIQVeHmp7HA/+BPKBryKJrJRPvSKu4/uFr91ZuavLNXtcCu/orUz8c6+2xi5mqCv4y9hLv4o4GfqXq3CgtgTOl9RDt1qetxe+RJjWpU7hRH1nfucfS6iog+DFUu5R/XxdRdvnxMTQwysjscU89pX8bA+C9Wrgz/gPabrigYjWMs+6CVqagJDIttW5h8RG2cmp2XpT5feJRUW0pUhce1O+X03xviZHG8GRDAO05Pva3B50qI5eXl4M2zY9X/JwQDEd2btW76rFemDzUSYuus5Qa+d4T18erYhhqSNhExWlPUJyeyIUf/SG3LTBmpLQdD0a9UbDgi4UPgwfyqEkyGVhXxozLhHV3ll4etTD7RzptylJ6zqbhCVofhvUwWy9xP5lV9GCeTnHwzog6gUEypRwfS3s24M98RUfKUhXcO7ESKYkNgfwtLUg7QGwtK40ILlBScGocAVPs4zX+NvFlFN/CpEMjVK16xHezQwaIJ7pWk2UN0re5LM2BlAMras3VFHXBdXj/VdcO44lwbhguz9ebHJLHV4YisCUVmgqUsqIwsqf6xcS9eh+dd5cIdkaQScEs36KRdtnCfjGkHwpwO3jmGXAASku2d5rDr25TvsJ2OhpNVws0QwJEGR3Vzapk3eHT1zQz2BCsesczK3vAsspU+7Nq3wY43oxTOWAJSbZ5pYxkOZY0KIBK5lDM/+7gXxBtiv5jcAxBaM00mxcuo1MKJMxsuByIcRq+Tea/MDXMT7xzAPKXtoRlWFyikCUPqmVbJ3maNM77H+6SqxghYsJBl599/Z/RQhAjQYMWljeLtQWvvZFTCrWem62RrGY/aEtJpmTb6PTDzHr/MszSXUFuPOJ41FQC7z73zyKiPK8IKvPDTEADdYIdDoTp7LYa30vudWzaXLIs46JjHu0G0y9Sl0TgAlHnllcJvEIdvPyJ/Rrgtu2Jp8UQUP3ZPPzjeP0dWL9ro1/wQZZ39wOg8X9h4VIl4gsVqJZUs3pNTJyJYj3MwOcFwOyCqgMgKvjfMhzzFPdY5APXCyKjrbdijOsy8wKtvCH1CVnRUTnSb68id6Q4oPKSH4y0pKe2BCAkvBrpBtHjnxpA3ZJxAQtlBu84dzrFboVJ2OC5/rsO5uANZNwSExM2vsWHiHFddLrwKTKW5qVNqXBVGRTHcPzUx7sAPYV+xikk2q0d3kAAA",
    quote: "Our product went from an idea to reality thanks to Crowdd and our amazing backers.",
    funded: "$250K",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Entrepreneur",
    company: "GreenTech",
    image: "https://th.bing.com/th/id/OIP.SChfefUOoag56bnF009QZgHaHa?w=165&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    quote: "The platform is intuitive and the team provided excellent guidance throughout our campaign.",
    funded: "$1.2M",
  },
]

export default function Landing() {
  return (
    <main className="landing-main">
      <Header />
      <ThemeToggle />
      <BackToTop />

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto">
          <div className="hero-grid">
            {/* Left side - Content */}
            <div className="hero-content">
              <div className="hero-text-group">
                <div className="hero-badge-container">
                  <span className="hero-badge">✨ Join 500K+ Backers & Creators</span>
                </div>
                <h1 className="hero-title">
                  <span className="hero-title-gradient">Bring Ideas to Life</span>
                </h1>
                <p className="hero-description">
                  Support innovative projects or launch your own. Crowdd connects passionate creators with backers ready
                  to fund tomorrow's breakthrough ideas.
                </p>
              </div>

             <div className="hero-buttons">
  <Link to="/discover" className="btn-primary">
    Explore Projects
  </Link>

  <Link to="/upload" className="btn-secondary">
    Launch Your Project
  </Link>
</div>


              <div className="hero-stats">
                <div>
                  <p className="stat-value">$2.5B+</p>
                  <p className="stat-label">Funded Projects</p>
                </div>
                <div>
                  <p className="stat-value">142K+</p>
                  <p className="stat-label">Projects Launched</p>
                </div>
                <div>
                  <p className="stat-value">98%</p>
                  <p className="stat-label">Success Rate</p>
                </div>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="hero-image">
              <div className="hero-image-bg" />
              <img src="/creative-team-collaborating.jpg" alt="Creative team collaborating" className="hero-img" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section id="projects" className="projects-section">
        <div className="max-w-7xl mx-auto">
          <div className="projects-header">
            <h2 className="section-title">Trending Projects</h2>
            <p className="section-subtitle">Discover amazing projects that are currently seeking support</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                {/* Image */}
                <div className="project-image-container">
                  <img src={project.image || "/placeholder.svg"} alt={project.title} className="project-image" />
                  <div className="project-category">{project.category}</div>
                </div>

                {/* Content */}
                <div className="project-body">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                  </div>

                  {/* Progress bar */}
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${Math.min((project.progress / project.goal) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="progress-info">
                      <span className="progress-percentage">{project.progress}%</span>
                      <span className="progress-days">{project.daysLeft} days left</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="project-stats">
                    <div>
                      <p className="stats-label">Backers</p>
                      <p className="stats-value">{project.backers.toLocaleString()}</p>
                    </div>
                    <button className="btn-back">Back Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="projects-footer">
            <button className="btn-view-all">View All Projects</button>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="how-section">
        <div className="max-w-7xl mx-auto">
          <div className="how-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Getting started on Crowdd is simple and straightforward</p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.number} className="step-container">
                {/* Connector line */}
                {step.number < 4 && <div className="step-connector" />}

                <div className="step-content">
                  {/* Circle with icon */}
                  <div className="step-icon-wrapper">
                    <div className="step-icon">
                      <span className="step-emoji">{step.icon}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="step-text">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-description">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Feature highlights */}
          <div className="features-grid">
            <div className="feature-card feature-blue">
              <p className="feature-value">0% Fees</p>
              <p className="feature-text">For 30 days when you launch your first project</p>
            </div>
            <div className="feature-card feature-purple">
              <p className="feature-value">24/7 Support</p>
              <p className="feature-text">Our team is always ready to help you succeed</p>
            </div>
            <div className="feature-card feature-blue">
              <p className="feature-value">Safe & Secure</p>
              <p className="feature-text">All transactions are protected and verified</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SUCCESS STORIES ===== */}
      <section id="stories" className="stories-section">
        <div className="max-w-7xl mx-auto">
          <div className="stories-header">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-subtitle">See how creators turned their dreams into reality</p>
          </div>

          <div className="stories-grid">
            {stories.map((story) => (
              <div key={story.id} className="story-card">
                <div className="story-header">
                  <img src={story.image || "/placeholder.svg"} alt={story.name} className="story-avatar" />
                  <div>
                    <p className="story-name">{story.name}</p>
                    <p className="story-role">
                      {story.role} at {story.company}
                    </p>
                  </div>
                </div>

                <p className="story-quote">"{story.quote}"</p>

                <div className="story-footer">
                  <p className="story-label">Funded Amount</p>
                  <p className="story-amount">{story.funded}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section">
        <div className="max-w-3xl mx-auto">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Make an Impact?</h2>
              <p className="cta-subtitle">
                Join thousands of creators and backers building the future together on Crowdd.
              </p>
            </div>

            <div className="cta-buttons">
  <Link to="/upload" className="btn-cta-primary">
    Start Your Campaign
  </Link>

  <Link to="/discover" className="btn-cta-secondary">
    Explore Projects
  </Link>
</div>

            <div className="cta-footer">
              <p>✓ No credit card required • ✓ Free to get started • ✓ Join 500K+ creators</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        <div className="max-w-7xl mx-auto">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-badge">
                  <span className="footer-logo-text">C</span>
                </div>
                <span className="footer-logo-name">Crowdd</span>
              </div>
              <p className="footer-description">Empowering creators and backers to build tomorrow's innovations.</p>
            </div>

            {/* For Creators */}
            <div className="footer-column">
              <h3 className="footer-title">For Creators</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Launch a Project</a>
                </li>
                <li>
                  <a href="#">How It Works</a>
                </li>
                <li>
                  <a href="#">Best Practices</a>
                </li>
                <li>
                  <a href="#">Funding Tips</a>
                </li>
              </ul>
            </div>

            {/* For Backers */}
            <div className="footer-column">
              <h3 className="footer-title">For Backers</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Browse Projects</a>
                </li>
                <li>
                  <a href="#">Safety & Protections</a>
                </li>
                <li>
                  <a href="#">Creator Directory</a>
                </li>
                <li>
                  <a href="#">Support</a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="footer-column">
              <h3 className="footer-title">Company</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
                <li>
                  <a href="#">Press</a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="footer-column">
              <h3 className="footer-title">Legal</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms of Service</a>
                </li>
                <li>
                  <a href="#">Cookie Policy</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social & Copyright */}
          <div className="footer-bottom">
            <p className="footer-copyright">© 2025 Crowdd. All rights reserved.</p>
            <div className="footer-social">
              <a href="#">Twitter</a>
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
