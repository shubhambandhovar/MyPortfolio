# Load necessary packages
install.packages("class")
install.packages("caret")
install.packages("ROCR")
library(class)
library(caret)
library(ROCR)

# Load and prepare dataset
df <- read.csv("C:\\Users\\ASUS\\OneDrive\\Desktop\\project\\covid_19_india.csv")
df <- df[complete.cases(df), ]
df <- df[, c("Cured", "Deaths", "Confirmed")]

# Normalize the data
normalize <- function(x) { (x - min(x)) / (max(x) - min(x)) }
df_n <- as.data.frame(lapply(df[, -3], normalize))

# Split data into training and test sets
set.seed(1)
idx <- sample(1:nrow(df_n), 0.7 * nrow(df_n))
train_n <- df_n[idx, ]
test_n <- df_n[-idx, ]
train_lbl <- factor(ifelse(df$Confirmed[idx] > median(df$Confirmed), "High", "Low"))
test_lbl <- factor(ifelse(df$Confirmed[-idx] > median(df$Confirmed), "High", "Low"))

# Train and predict with KNN
k <- 5
knn_pred <- knn(train = train_n, test = test_n, cl = train_lbl, k = k)

# Evaluate with confusion matrix
confusionMatrix(knn_pred, test_lbl)

# ROC curve and AUC
knn_pred_numeric <- as.numeric(knn_pred == "High")
test_lbl_numeric <- as.numeric(test_lbl == "High")

pred <- prediction(knn_pred_numeric, test_lbl_numeric)
perf <- performance(pred, measure = "tpr", x.measure = "fpr")

plot(perf, col = "blue", main = "ROC Curve for KNN on COVID-19 Data")
abline(a = 0, b = 1, lty = 2)

# Calculate and display AUC
auc <- performance(pred, measure = "auc")
auc_value <- auc@y.values[[1]]
auc_value

