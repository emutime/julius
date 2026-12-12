#ifndef STUB_TIME_H
#define STUB_TIME_H
typedef long clock_t; typedef long time_t;
struct tm { int tm_sec; int tm_min; int tm_hour; int tm_mday; int tm_mon; int tm_year; int tm_wday; int tm_yday; int tm_isdst; };
#define CLOCKS_PER_SEC 1000
extern clock_t clock(void);
extern time_t time(time_t *);
extern struct tm *localtime(const time_t *);
extern size_t strftime(char *, size_t, const char *, const struct tm *);
#endif
